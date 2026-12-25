// 執行：node test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const logic = read('words.js') + read('index.html').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const names = 'SIZE, REVIEWS, STEPS, WORDS, GROUPS, dayOf, empty, unseen, nextGroup, dueWords, plan, answer, missed, askAI, parse';
const { SIZE, REVIEWS, WORDS, GROUPS, dayOf, empty, nextGroup, dueWords, plan, answer, missed, askAI, parse } =
  new Function(`${logic}; return { ${names} };`)();

// 字表：不重複，五欄都有，例句裡真的有這個字，標點完整
assert.deepEqual([WORDS.length, GROUPS], [2809, 141]);
assert.equal(new Set(WORDS.map(w => w.word)).size, WORDS.length);
const KINDS = ['名詞', '動詞', '形容詞', '副詞', '代名詞', '介系詞', '連接詞', '限定詞', '數詞', '助動詞', '感嘆詞', '冠詞'];
for (const w of WORDS) {
  assert.match(w.word, /^([a-z]+|I)$/);
  assert.ok(KINDS.includes(w.kind), w.word);
  assert.match(w.meaning, /^[（…\u4e00-\u9fff][^,;|]*(?<!；)$/, w.word);
  assert.match(w.sentence, /^[A-Z][\x20-\x7e]+[.?!]"?$/, w.word);
  assert.match(w.sentence, new RegExp(`\\b${w.word}`, 'i'), w.word);
  assert.ok(w.sentence.split(' ').length <= 12, w.word);
  assert.match(w.chinese, /[\u4e00-\u9fff].*[。？！」）]$/, w.word);
}

// 日期：同一天算同一個數字，跨月、跨年都連續
assert.equal(dayOf(new Date(2026, 11, 31, 23, 59)) + 1, dayOf(new Date(2027, 0, 1, 0, 1)));

// 記得：1、3、7、14、30、90 天，之後算學會；忘了：回到明天重新開始
const D = 20000;
let p = answer(undefined, false, D), day = D;
assert.deepEqual(p, [-1, D]);
const gaps = [];
while (p[0] < 6) { const q = answer(p, true, day); gaps.push(q[1] - day); p = q; day = q[1]; }
assert.deepEqual(gaps.slice(0, 6), [1, 3, 7, 14, 30, 90]);
assert.deepEqual(p, [6, 0]);
assert.deepEqual(answer(undefined, true, D), [4, D + 30]);  // 本來就會
assert.deepEqual(answer([4, D], true, D), [5, D + 90]);
assert.deepEqual(answer([4, D], false, D), [-1, D]);

// 每天的份量
const s = empty(D);
assert.deepEqual([plan(s, D).due.length, plan(s, D).fresh.length, plan(s, D).group], [0, 20, 1]);
for (const w of WORDS.slice(0, 20)) s.words[w.word] = [0, D + 1];
s.last = D;
assert.deepEqual([plan(s, D).fresh.length, plan(s, D, true).fresh.length, plan(s, D).group], [0, 20, 2]);
assert.deepEqual([plan(s, D + 1).due.length, plan(s, D + 1).fresh.length], [20, 20]);
assert.equal(missed(s, D).length, 20);
// 積了太多：只給 40 個，拖最久的先出現，先不給新字
WORDS.slice(20, 80).forEach((w, i) => { s.words[w.word] = [1, D - i]; });
const heavy = plan(s, D + 1);
assert.deepEqual([heavy.due.length, heavy.waiting, heavy.fresh.length], [REVIEWS, 80, 0]);
assert.equal(heavy.due[0].word, WORDS[79].word);
// 後面的組都看過了，會回到前面還沒看過的組
const skip = empty(D);
for (const w of WORDS.slice(80 * SIZE)) skip.words[w.word] = [6, 0];
assert.deepEqual([nextGroup(skip, 81), nextGroup(skip, 141), nextGroup(skip, 5)], [1, 1, 5]);
// 學會的不再出現；全部看過就沒有下一組
for (const w of WORDS) s.words[w.word] = [6, 0];
assert.deepEqual([dueWords(s, D + 999).length, nextGroup(s, 1)], [0, null]);

// 模擬每天都用、每次有兩成忘記：複習量不會失控，最後都學會
let seed = 7;
const lucky = () => (seed = seed * 16807 % 2147483647) / 2147483647 > .2;
const sim = empty(D);
let most = 0, d = D, read1 = 0;
for (; d < D + 3000 && !(nextGroup(sim, 1) === null && WORDS.every(w => sim.words[w.word][0] === 6)); d++) {
  if (!read1 && nextGroup(sim, 1) === null) read1 = d - D;
  const { due, fresh } = plan(sim, d);
  most = Math.max(most, due.length + fresh.length);
  for (const w of [...due, ...fresh]) {
    sim.words[w.word] = answer(sim.words[w.word], lucky(), d);
    if (sim.words[w.word][0] === -1) sim.words[w.word] = answer(sim.words[w.word], true, d);
  }
  if (fresh.length) sim.last = d;
}
assert.ok(d < D + 3000);
assert.ok(most <= REVIEWS + SIZE);

// 備份：還原後一模一樣；壞掉的、不認得的都不會弄亂進度
const kept = { ...empty(D), words: { soft: [2, D + 7], hat: [-1, D], I: [6, 0] }, group: 3, last: D };
assert.deepEqual(parse(JSON.stringify(kept)), kept);
for (const bad of ['', 'hello', '[]', '{}', '{"v":3,"words":{}}', '{"v":1,"words":[]}', 'null']) assert.equal(parse(bad), null, bad);
assert.deepEqual(parse('{"v":1,"words":{"soft":[1,5],"zzz":[1,5],"hat":"x","row":[9,5]},"group":999}'),
  { v: 2, words: { soft: [1, 5] }, group: GROUPS, last: 0, saved: 0 });
// 試用版的進度：第 3 組變成第 83 組，學過的字不變；還沒開始學的從頭開始
assert.equal(WORDS[80 * SIZE].word, 'soft');
assert.deepEqual(parse('{"v":1,"words":{"soft":[4,9]},"group":3,"last":7,"saved":8}'),
  { v: 2, words: { soft: [4, 9] }, group: 83, last: 7, saved: 8 });
assert.equal(parse('{"v":1,"words":{},"group":1}').group, 1);

assert.match(askAI(WORDS.slice(0, 2)), /^我正在學這些英文單字：the, be\n/);
console.log(`全部通過（${WORDS.length} 個字，模擬 ${read1} 天看完、${d - D} 天全部學會，一天最多 ${most} 個）`);
