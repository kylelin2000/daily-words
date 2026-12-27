// 執行：node test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const logic = read('words.js') + read('index.html').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const names = 'NEW, REVIEWS, RECENT, LEARNED, WORDS, FORGOT, HARD, GOOD, EASY, dayOf, empty, draw, dueWords, plan, answer, when, known, pick, askAI, parse';
const { NEW, REVIEWS, RECENT, LEARNED, WORDS, FORGOT, HARD, GOOD, EASY, dayOf, empty, draw, dueWords, plan, answer, when, known, pick, askAI, parse } =
  new Function(`${logic}; return { ${names} };`)();

// 字表：不重複，七欄都有，例句裡真的有這個字，標點完整；英文解釋不超過 60 個字元；音標只用 KK 符號，兩個音節以上剛好一個重音
assert.equal(WORDS.length, 2809);
assert.equal(new Set(WORDS.map(w => w.word)).size, WORDS.length);
const KINDS = ['名詞', '動詞', '形容詞', '副詞', '代名詞', '介系詞', '連接詞', '限定詞', '數詞', '助動詞', '感嘆詞', '冠詞'];
for (const w of WORDS) {
  assert.match(w.word, /^([a-z]+|I)$/);
  assert.ok(KINDS.includes(w.kind), w.word);
  assert.match(w.meaning, /^[（…\u4e00-\u9fff][^,;|]*(?<!；)$/, w.word);
  assert.match(w.sentence, /^[A-Z][\x20-\x7e]+[.?!]"?$/, w.word);
  assert.match(w.sentence, new RegExp(`\\b${w.word}`, 'i'), w.word);
  assert.ok(w.sentence.split(' ').length <= 12, w.word);
  assert.match(w.sound, /^[ɑæʌəɔaɛɝɚeɪiʊuobdfghjklmnprstvwzðŋʃʒθˋˏ]+$/, w.word);
  assert.doesNotMatch(w.sound, /[ˋˏ]$|a(?![ɪʊ])/, w.word);
  assert.match(w.english, /^(?=[a-z(\d]|Saturday )[^|<>`&]{4,60}$/, w.word);
  assert.match(w.english, /^[\x20-\x7e]+$/, w.word);
  if (w.kind === '動詞') assert.match(w.english, /^(\([^)]+\) |used )?to |^used to /, w.word);
  const vowels = w.sound.match(/a[ɪʊ]|ɔɪ|[ɑæʌəɔɛɝɚeɪiʊuo]/g).length;
  assert.equal(w.sound.split('ˋ').length - 1, vowels > 1 ? 1 : 0, w.word);
  assert.match(w.chinese, /[\u4e00-\u9fff].*[。？！」）]$/, w.word);
}

// 念法會隨意思改變的字，要和例句一致
const sound = Object.fromEntries(WORDS.map(w => [w.word, w.sound]));
for (const [w, k] of Object.entries({ live: 'lɪv', use: 'juz', close: 'kloz', read: 'rid', lead: 'lid', wind: 'wɪnd', tear: 'tɪr', wound: 'wund',
  record: 'ˋrɛkɚd', minute: 'ˋmɪnɪt', object: 'ˋɑbdʒɪkt', present: 'ˋprɛzənt', desert: 'ˋdɛzɚt', excuse: 'ɪkˋskjuz', abuse: 'əˋbjus' })) assert.equal(sound[w], k, w);

// 日期：同一天算同一個數字，跨月、跨年都連續
assert.equal(dayOf(new Date(2026, 11, 31, 23, 59)) + 1, dayOf(new Date(2027, 0, 1, 0, 1)));

// 四個按鈕：一直按記得會越隔越久，最後學會；每個階段按鈕上寫的都和實際一樣
const D = 20000, all = [FORGOT, HARD, GOOD, EASY];
let p, day = D;
const gaps = [];
while (p?.[0] !== LEARNED) { const q = answer(p, GOOD, day); if (q[0] < LEARNED) gaps.push(q[1] - day); p = q; day = q[1]; }
assert.deepEqual(gaps, [3, 7, 14, 30, 90]);
assert.deepEqual(p, [LEARNED, day]);
const labels = old => all.map(level => when(old, level)).join(' ');
assert.equal(labels(undefined), '今天 明天 3 天後 不再出現');
assert.deepEqual(answer([4, D], FORGOT, D), [0, D]);
assert.equal(labels([0, D]), '今天 明天 3 天後 90 天後');
assert.equal(labels([2, D]), '今天 7 天後 14 天後 90 天後');
assert.equal(labels([4, D]), '今天 30 天後 90 天後 90 天後');
assert.equal(labels([5, D]), '今天 90 天後 不再出現 不再出現');

// 每天的份量
const s = empty(), amount = d => { const { due, fresh } = plan(s, d); return [due.length, fresh]; };
assert.deepEqual(amount(D), [0, NEW]);
for (const w of WORDS.slice(0, 8)) s.words[w.word] = [0, D + 1];
[s.day, s.count] = [D, 8];
assert.deepEqual(amount(D), [0, 12]);     // 中途離開，回來接著學剩下的
s.count = NEW;
assert.deepEqual(amount(D), [0, 0]);
assert.deepEqual(amount(D + 1), [8, NEW]);
// 積了太多：只給 40 個，拖最久的先出現，先不給新字
WORDS.slice(20, 80).forEach((w, i) => { s.words[w.word] = [1, D - i]; });
const heavy = plan(s, D + 1);
assert.deepEqual([heavy.due.length, heavy.fresh], [REVIEWS, 0]);
assert.equal(heavy.due[0].word, WORDS[79].word);

// 隨機抽字：不重複、不抽看過的；常用和少用的字機會一樣
let seed = 7;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const got = draw(s, 100, random).map(w => w.word);
assert.equal(new Set(got).size, 100);
assert.ok(got.every(w => !s.words[w]));
let front = 0;
for (let i = 0; i < 200; i++) front += draw(empty(), 20, random).filter(w => WORDS.indexOf(w) < WORDS.length / 2).length;
assert.ok(front > 1850 && front < 2150, String(front));
// 學會的不再出現；全部看過就沒有新字
for (const w of WORDS) s.words[w.word] = [LEARNED, 0];
assert.deepEqual([dueWords(s, D + 999).length, plan(s, D + 999).fresh, draw(s, 20).length], [0, 0, 0]);

// 很熟的字：隔到 90 天和不再出現的都列出來；點了今天就會再考
const k = { ...empty(), words: { soft: [5, D + 90], hat: [LEARNED, 0], row: [4, D + 30], I: [0, D] } };
assert.deepEqual(known(k), ['soft', 'hat']);  // 舊版沒記日期的排最後

// 最近變熟的在前面；沒打字只列 20 個，打字就從全部裡找開頭相同的
const many = { ...empty(), words: { ...Object.fromEntries(WORDS.map(w => [w.word, [LEARNED, 0]])), soil: [5, D + 90], above: answer([5, D], GOOD, D - 1), hat: [LEARNED, D - 2] } };
assert.deepEqual(known(many).slice(0, 4), ['soil', 'above', 'hat', 'a']);
assert.equal(pick(known(many), '').length, RECENT);
assert.deepEqual(pick(known(many), 'ab'), WORDS.map(w => w.word).filter(w => w.startsWith('ab')).sort());
assert.ok(pick(known(many), 'i').includes('I'));
assert.deepEqual(pick(known(many), 'zzz'), []);
k.words.hat = [0, D];
assert.deepEqual(known(k), ['soft']);
assert.ok(dueWords(k, D).some(w => w.word === 'hat'));
assert.equal(labels(k.words.hat), '今天 明天 3 天後 90 天後');

// 模擬每天都用：兩成忘了、一成五有點難、兩成很熟。複習量不會失控，最後都學會
const sim = empty();
let most = 0, d = D, seenAll = 0;
for (; d < D + 3000 && !WORDS.every(w => sim.words[w.word]?.[0] === LEARNED); d++) {
  if (!seenAll && !plan(sim, d).unseen) seenAll = d - D;
  const { due, fresh } = plan(sim, d);
  most = Math.max(most, due.length + fresh);
  for (const w of [...due, ...draw(sim, fresh, random)]) {
    const x = random(), level = x < .2 ? FORGOT : x < .35 ? HARD : x < .8 ? GOOD : EASY;
    sim.words[w.word] = answer(sim.words[w.word], level, d);
    if (level === FORGOT) sim.words[w.word] = answer(sim.words[w.word], HARD, d);
  }
}
assert.ok(d < D + 3000);
assert.ok(most <= REVIEWS + NEW);

// 讀回進度：一模一樣；壞掉的、不認得的都不會弄亂進度
const kept = { ...empty(), words: { soft: [2, D + 7], hat: [0, D], I: [LEARNED, 0] }, day: D, count: 5 };
assert.deepEqual(parse(JSON.stringify(kept)), kept);
for (const bad of ['', 'hello', '[]', '{}', '{"v":3,"words":{}}', '{"v":1,"words":[]}', 'null']) assert.equal(parse(bad), null, bad);
assert.deepEqual(parse('{"v":2,"words":{"hat":[-1,9]},"day":9,"count":1}').words, { hat: [0, 9] });  // 舊版的「忘了」
// 舊版分組的進度：學過的字不變，今天學過一組就算今天學完
assert.deepEqual(parse('{"v":2,"words":{"soft":[1,5],"zzz":[1,5],"hat":"x","row":[9,5]},"group":83,"last":7,"saved":8}'),
  { v: 2, words: { soft: [1, 5] }, day: 7, count: NEW });

assert.match(askAI(['soft', 'row']), /^我正在學這些英文單字：soft, row\n/);
console.log(`全部通過（${WORDS.length} 個字，模擬 ${seenAll} 天看完、${d - D} 天全部學會，一天最多 ${most} 個）`);
