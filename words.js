// 字表：一行一個字，依常用程度排列。
// 每行依序是：單字|詞性|中文|例句|例句中文|KK 音標。中文的「；」後面是其他常用的意思。
// 單字與順序來自 NGSL 1.2；中文與例句為自行撰寫；音標改作自 CMU 發音辭典。
const TEXTS = `the|冠詞|這個、那個（指特定的）|Please close the door.|請把門關上。|ðə
be|動詞|是、成為|I want to be a teacher.|我想當老師。|bi
and|連接詞|和、而且|I need bread and milk.|我需要麵包和牛奶。|ænd
of|介系詞|…的|I'd like a cup of tea.|我想要一杯茶。|əv
to|介系詞|到、向|I walk to work every day.|我每天走路去上班。|tu
a|冠詞|一個|I saw a dog in the park.|我在公園看到一隻狗。|ə
in|介系詞|在…裡面|The keys are in my bag.|鑰匙在我的包包裡。|ɪn
have|動詞|有；吃、喝|I have two sisters.|我有兩個姊妹。|hæv
it|代名詞|它|I lost my pen. Have you seen it?|我的筆不見了，你有看到嗎？|ɪt
you|代名詞|你、你們|Can I help you?|我可以幫你嗎？|ju
he|代名詞|他|He is my brother.|他是我哥哥。|hi
for|介系詞|為了、給|This gift is for my mother.|這份禮物是給我媽媽的。|fɔr
they|代名詞|他們|They live next door.|他們住在隔壁。|ðe
not|副詞|不、沒有|I am not hungry.|我不餓。|nɑt
that|限定詞|那、那個|How much is that shirt?|那件襯衫多少錢？|ðæt
we|代名詞|我們|We are ready to go.|我們準備好出發了。|wi
on|介系詞|在…上面|Your phone is on the table.|你的手機在桌上。|ɑn
with|介系詞|和…一起；帶有|Do you want to come with me?|你想和我一起來嗎？|wɪð
this|限定詞|這、這個|This cake is delicious.|這個蛋糕很好吃。|ðɪs
I|代名詞|我|My friend and I went hiking.|我和朋友去健行。|aɪ
do|動詞|做|What do you do on weekends?|你週末都做什麼？|du
as|介系詞|作為；如同|She works as a nurse.|她的工作是護理師。|æz
at|介系詞|在（某地點或時間）|Let's meet at seven.|我們七點見。|æt
she|代名詞|她|She is my best friend.|她是我最好的朋友。|ʃi
but|連接詞|但是|I called, but nobody answered.|我打了電話，但沒有人接。|bʌt
from|介系詞|從、來自|I am from Taiwan.|我來自台灣。|frɑm
by|介系詞|搭乘；由；在…旁邊|I go to school by bus.|我搭公車上學。|baɪ
will|助動詞|將會|I will call you tonight.|我今晚會打電話給你。|wɪl
or|連接詞|或者|Would you like tea or coffee?|你想喝茶還是咖啡？|ɔr
say|動詞|說|What did you say?|你說什麼？|se
go|動詞|去、走|I have to go now.|我現在得走了。|go
so|連接詞|所以|I was tired, so I went to bed.|我累了，所以就去睡了。|so
all|限定詞|全部的|All the shops are closed today.|今天所有的店都沒開。|ɔl
if|連接詞|如果|Call me if you need help.|如果需要幫忙，打電話給我。|ɪf
one|數詞|一、一個|I only need one ticket.|我只需要一張票。|wʌn
would|助動詞|會、願意（較客氣）|What would you like to drink?|你想喝什麼？|wʊd
about|介系詞|關於；大約|Tell me about your trip.|跟我說說你的旅行。|əˋbaʊt
can|助動詞|能、可以|Can you swim?|你會游泳嗎？|kæn
which|代名詞|哪一個|Which color do you like?|你喜歡哪個顏色？|wɪtʃ
there|副詞|那裡；（there is）有|There is a bank near here.|這附近有一家銀行。|ðɛr
know|動詞|知道、認識|Do you know his name?|你知道他的名字嗎？|no
more|限定詞|更多的|I need more time.|我需要更多時間。|mɔr
get|動詞|得到、拿到|Did you get my message?|你有收到我的訊息嗎？|gɛt
who|代名詞|誰|Who is that man?|那個男人是誰？|hu
like|動詞|喜歡；（介系詞）像|I like your new hat.|我喜歡你的新帽子。|laɪk
when|副詞|什麼時候|When does the store open?|這家店什麼時候開？|wɛn
think|動詞|想、認為|I think it's a good idea.|我認為這是個好主意。|θɪŋk
make|動詞|做、製作|Let's make dinner together.|我們一起做晚餐吧。|mek
time|名詞|時間；次數|What time is it?|現在幾點？|taɪm
see|動詞|看見；明白|I can't see without my glasses.|我不戴眼鏡就看不見。|si
what|代名詞|什麼|What is your favorite food?|你最喜歡什麼食物？|wɑt
up|副詞|向上|Please stand up.|請站起來。|ʌp
some|限定詞|一些|I bought some apples.|我買了一些蘋果。|sʌm
other|形容詞|其他的|Do you have any other questions?|你還有其他問題嗎？|ˋʌðɚ
out|副詞|出去、在外|Let's eat out tonight.|我們今晚去外面吃吧。|aʊt
good|形容詞|好的|That was a good movie.|那是一部好電影。|gʊd
people|名詞|人們|Many people work from home now.|現在很多人在家工作。|ˋpipəl
year|名詞|年|I moved here last year.|我去年搬來這裡。|jɪr
take|動詞|拿、帶；花費（時間）|Don't forget to take your umbrella.|別忘了帶你的傘。|tek
no|限定詞|沒有；不|I have no idea.|我不知道。|no
well|副詞|很好地|She speaks English well.|她英文說得很好。|wɛl
because|連接詞|因為|I'm late because I missed the bus.|我遲到了，因為沒趕上公車。|bɪˋkɔz
very|副詞|非常|The soup is very hot.|湯非常燙。|ˋvɛrɪ
just|副詞|剛剛；只是|I just got home.|我剛到家。|dʒʌst
come|動詞|來|Can you come to my party?|你可以來我的派對嗎？|kʌm
could|助動詞|可以（較客氣）；能夠|Could you open the window?|可以請你打開窗戶嗎？|kʊd
work|動詞|工作；（機器）運作|I work in a small office.|我在一間小辦公室工作。|wɝk
use|動詞|使用|Can I use your phone?|我可以用你的手機嗎？|juz
than|連接詞|比|My brother is taller than me.|我弟弟比我高。|ðæn
now|副詞|現在|What are you doing now?|你現在在做什麼？|naʊ
then|副詞|然後；那時|Finish your homework, then you can play.|先寫完作業，然後就可以玩。|ðɛn
also|副詞|也|She is a singer and also an actor.|她是歌手，也是演員。|ˋɔlso
into|介系詞|進入…裡面|He walked into the room.|他走進房間。|ˋɪntu
only|副詞|只有、僅僅|I only have five minutes.|我只有五分鐘。|ˋonlɪ
look|動詞|看；看起來|Look at that beautiful bird.|你看那隻漂亮的鳥。|lʊk
want|動詞|想要|I want to go home.|我想回家。|wɑnt
give|動詞|給|Can you give me the salt?|可以把鹽拿給我嗎？|gɪv
first|形容詞|第一的、最初的|This is my first day at work.|今天是我上班的第一天。|fɝst
new|形容詞|新的|I need a new pair of shoes.|我需要一雙新鞋。|nu
way|名詞|方法；路|Is there a better way to do this?|有更好的方法做這件事嗎？|we
find|動詞|找到；發現|I can't find my keys.|我找不到鑰匙。|faɪnd
over|介系詞|在…上方；超過|The plane flew over our house.|飛機從我們家上方飛過。|ˋovɚ
any|限定詞|任何|Do you have any plans tonight?|你今晚有任何計畫嗎？|ˋɛnɪ
after|介系詞|在…之後|Let's go for a walk after dinner.|晚餐後去散步吧。|ˋæftɚ
day|名詞|天、日子|It was a long day.|今天真是漫長的一天。|de
where|副詞|哪裡|Where is the restroom?|洗手間在哪裡？|wɛr
thing|名詞|東西、事情|I have a few things to do.|我有幾件事要做。|θɪŋ
most|限定詞|大多數的；最|Most stores open at ten.|大多數的店十點開門。|most
should|助動詞|應該|You should see a doctor.|你應該去看醫生。|ʃʊd
need|動詞|需要|I need some help.|我需要幫忙。|nid
much|限定詞|很多（不可數）|We don't have much time.|我們沒有很多時間。|mʌtʃ
right|形容詞|正確的；右邊的|You are right, and I was wrong.|你是對的，我錯了。|raɪt
how|副詞|如何、怎麼|How do I get to the station?|去車站要怎麼走？|haʊ
back|副詞|回來、向後；（名詞）背部|I'll be back in ten minutes.|我十分鐘後回來。|bæk
mean|動詞|意思是|What does this word mean?|這個字是什麼意思？|min
even|副詞|甚至、連|He didn't even say goodbye.|他連再見都沒說。|ˋivɪn
may|助動詞|可能；可以|It may rain this afternoon.|今天下午可能會下雨。|me
here|副詞|這裡|Please sign your name here.|請在這裡簽名。|hɪr
many|限定詞|許多（可數）|How many children do you have?|你有幾個孩子？|ˋmɛnɪ
such|限定詞|這樣的、如此|It was such a nice day.|那天天氣真好。|sʌtʃ
last|形容詞|上一個的；最後的|I saw her last week.|我上星期見到她。|læst
child|名詞|孩子|The child is crying.|那個孩子在哭。|tʃaɪld
tell|動詞|告訴|Don't tell anyone my secret.|不要把我的祕密告訴任何人。|tɛl
really|副詞|真的、非常|I really like this song.|我真的很喜歡這首歌。|ˋriəlɪ
call|動詞|打電話；稱呼|I'll call you later.|我晚點打電話給你。|kɔl
before|介系詞|在…之前|Wash your hands before dinner.|晚餐前要洗手。|bɪˋfɔr
company|名詞|公司|She works for a big company.|她在一家大公司上班。|ˋkʌmpənɪ
through|介系詞|穿過、透過|We walked through the park.|我們走路穿過公園。|θru
down|副詞|向下|Please sit down.|請坐下。|daʊn
show|動詞|給…看、展示；（名詞）節目|Can you show me your photos?|可以給我看你的照片嗎？|ʃo
life|名詞|生活、生命|Life in the city is busy.|城市的生活很忙碌。|laɪf
man|名詞|男人|The man at the door is my uncle.|門口的男人是我叔叔。|mæn
change|動詞|改變；（名詞）零錢|I need to change my plans.|我需要改變計畫。|tʃendʒ
place|名詞|地方|This is a quiet place to study.|這是個適合讀書的安靜地方。|ples
long|形容詞|長的、久的|She has long hair.|她有一頭長髮。|lɔŋ
between|介系詞|在…之間|The bank is between two shops.|銀行在兩家店之間。|bɪˋtwin
feel|動詞|感覺、覺得|I feel much better today.|我今天覺得好多了。|fil
too|副詞|太；也|This bag is too heavy.|這個包包太重了。|tu
still|副詞|仍然、還|Are you still at work?|你還在上班嗎？|stɪl
problem|名詞|問題、麻煩|We have a problem with the computer.|電腦出了問題。|ˋprɑbləm
write|動詞|寫|Write your answer on the paper.|把答案寫在紙上。|raɪt
same|形容詞|相同的|We go to the same school.|我們讀同一所學校。|sem
lot|名詞|很多（a lot of）|I have a lot of work today.|我今天有很多工作。|lɑt
great|形容詞|很棒的；巨大的|We had a great time.|我們玩得很開心。|gret
try|動詞|嘗試、努力|Try this soup. It's good.|試試這個湯，很好喝。|traɪ
leave|動詞|離開；留下|What time do you leave work?|你幾點下班？|liv
number|名詞|數字、號碼|What is your phone number?|你的電話號碼是多少？|ˋnʌmbɚ
both|限定詞|兩者都|Both my parents are teachers.|我的父母都是老師。|boθ
own|形容詞|自己的；（動詞）擁有|I want my own room.|我想要自己的房間。|on
part|名詞|部分|The best part of the trip was the food.|旅行中最棒的部分是食物。|pɑrt
point|名詞|重點、要點；（動詞）指向|I see your point.|我懂你的意思。|pɔɪnt
little|形容詞|小的；少許的|They live in a little house.|他們住在一間小房子裡。|ˋlɪtəl
help|動詞|幫助|Can you help me with this box?|可以幫我搬這個箱子嗎？|hɛlp
ask|動詞|問、請求|Can I ask you a question?|我可以問你一個問題嗎？|æsk
meet|動詞|見面、認識|Nice to meet you.|很高興認識你。|mit
start|動詞|開始|The movie starts at eight.|電影八點開始。|stɑrt
talk|動詞|談話、聊天|We need to talk.|我們需要談談。|tɔk
something|代名詞|某件事、某樣東西|I want to tell you something.|我想告訴你一件事。|ˋsʌmθɪŋ
put|動詞|放|Put the milk in the fridge.|把牛奶放進冰箱。|pʊt
another|限定詞|另一個、再一個|Can I have another cup of coffee?|我可以再來一杯咖啡嗎？|əˋnʌðɚ
become|動詞|變成、成為|He wants to become a doctor.|他想成為醫生。|bɪˋkʌm
interest|名詞|興趣；利息|She has an interest in art.|她對藝術有興趣。|ˋɪntrɪst
country|名詞|國家；鄉下|Which country are you from?|你來自哪個國家？|ˋkʌntrɪ
old|形容詞|老的、舊的|This is an old photo of me.|這是我的舊照片。|old
each|限定詞|每一個|Each student has a book.|每個學生都有一本書。|itʃ
school|名詞|學校|My son walks to school.|我兒子走路上學。|skul
late|形容詞|遲到的、晚的|Sorry, I'm late.|抱歉，我遲到了。|let
high|形容詞|高的|The price is too high.|價格太高了。|haɪ
different|形容詞|不同的|We have different ideas.|我們有不同的想法。|ˋdɪfərənt
off|副詞|關掉；離開|Turn off the lights, please.|請把燈關掉。|ɔf
next|形容詞|下一個的|See you next Monday.|下星期一見。|nɛkst
end|名詞|結束、末端；（動詞）結束|I'll finish it by the end of the day.|我今天結束前會完成。|ɛnd
live|動詞|住、生活|Where do you live?|你住在哪裡？|lɪv
why|副詞|為什麼|Why are you laughing?|你為什麼在笑？|waɪ
while|連接詞|當…的時候；然而|I listen to music while I cook.|我煮飯時會聽音樂。|waɪl
world|名詞|世界|She wants to travel around the world.|她想環遊世界。|wɝld
week|名詞|星期、週|I exercise three times a week.|我每週運動三次。|wik
play|動詞|玩；演奏；打（球）|The children play outside every day.|孩子們每天在外面玩。|ple
might|助動詞|可能、也許|I might be a little late.|我可能會晚一點到。|maɪt
must|助動詞|必須；一定|You must stop at a red light.|紅燈時必須停下來。|mʌst
home|名詞|家|I stayed at home all day.|我整天待在家。|hom
never|副詞|從不、從未|I have never been to Japan.|我從沒去過日本。|ˋnɛvɚ
include|動詞|包括|Does the price include breakfast?|價格包含早餐嗎？|ɪnˋklud
course|名詞|課程|I'm taking a cooking course.|我正在上烹飪課。|kɔrs
house|名詞|房子|Their house has a big garden.|他們的房子有個大花園。|haʊs
report|名詞|報告；（動詞）回報|I have to finish this report today.|我今天必須完成這份報告。|rɪˋpɔrt
group|名詞|團體、組|We work in a small group.|我們以小組方式工作。|grup
case|名詞|情況、案例；盒子|In that case, I'll wait.|如果是那樣，我就等。|kes
woman|名詞|女人|That woman is my teacher.|那位女士是我的老師。|ˋwʊmən
around|介系詞|在…周圍、環繞|There are trees around the house.|房子周圍有樹。|əˋraʊnd
book|名詞|書；（動詞）預訂|I'm reading a good book.|我正在讀一本好書。|bʊk
family|名詞|家庭、家人|My family lives in Tainan.|我的家人住在台南。|ˋfæməlɪ
seem|動詞|似乎、看起來|You seem tired today.|你今天看起來很累。|sim
let|動詞|讓|Let me help you.|讓我幫你。|lɛt
again|副詞|再一次|Can you say that again?|可以再說一次嗎？|əˋgɛn
kind|名詞|種類；（形容詞）親切的|What kind of music do you like?|你喜歡哪種音樂？|kaɪnd
keep|動詞|保持；保留|Please keep the door open.|請讓門開著。|kip
hear|動詞|聽見|Can you hear me?|你聽得到我說話嗎？|hɪr
system|名詞|系統|The new system is easy to use.|新系統很容易使用。|ˋsɪstəm
every|限定詞|每一個|I drink coffee every morning.|我每天早上喝咖啡。|ˋɛvrɪ
question|名詞|問題|That's a good question.|這是個好問題。|ˋkwɛstʃən
during|介系詞|在…期間|Don't use your phone during the movie.|看電影時不要用手機。|ˋdʊrɪŋ
always|副詞|總是|She is always on time.|她總是很準時。|ˋɔlwez
big|形容詞|大的|They have a big dog.|他們有一隻大狗。|bɪg
set|動詞|設定；擺放；（名詞）一套|I set my alarm for six.|我把鬧鐘設在六點。|sɛt
small|形容詞|小的|This shirt is too small.|這件襯衫太小了。|smɔl
study|動詞|讀書、研究；（名詞）研究|I study English every night.|我每天晚上讀英文。|ˋstʌdɪ
follow|動詞|跟隨；遵守|Please follow me.|請跟我來。|ˋfɑlo
begin|動詞|開始|Let's begin the meeting.|我們開始開會吧。|bɪˋgɪn
important|形容詞|重要的|This is an important email.|這是一封重要的電子郵件。|ɪmˋpɔrtənt
since|連接詞|自從；因為|I've known him since we were kids.|我從小就認識他。|sɪns
run|動詞|跑；經營|I run in the park on Sundays.|我星期天在公園跑步。|rʌn
under|介系詞|在…下面|The cat is under the bed.|貓在床底下。|ˋʌndɚ
turn|動詞|轉、轉彎|Turn left at the next corner.|在下個轉角左轉。|tɝn
few|限定詞|很少的；（a few）幾個|I have a few questions.|我有幾個問題。|fju
bring|動詞|帶來|Can you bring some drinks?|你可以帶一些飲料來嗎？|brɪŋ
early|副詞|早|I got up early this morning.|我今天早上很早起床。|ˋɝlɪ
hand|名詞|手；（動詞）遞給|Hold my hand.|牽著我的手。|hænd
state|名詞|狀態；州|The house is in a bad state.|這間房子的狀況很糟。|stet
move|動詞|移動；搬家|Can you move your car?|可以移一下你的車嗎？|muv
money|名詞|錢|I don't have enough money.|我的錢不夠。|ˋmʌnɪ
fact|名詞|事實|The fact is that we need help.|事實上，我們需要幫忙。|fækt
however|副詞|然而|I like the house. However, it is too small.|我喜歡這間房子，然而它太小了。|haʊˋɛvɚ
area|名詞|地區、區域|This is a quiet area.|這是個安靜的地區。|ˋɛrɪə
provide|動詞|提供|The hotel provides free breakfast.|飯店提供免費早餐。|prəˋvaɪd
name|名詞|名字；（動詞）命名|What is your name?|你叫什麼名字？|nem
read|動詞|閱讀|I read before I go to sleep.|我睡前會看書。|rid
friend|名詞|朋友|She is an old friend of mine.|她是我的老朋友。|frɛnd
month|名詞|月|I pay the rent every month.|我每個月付房租。|mʌnθ
large|形容詞|大的|I'd like a large coffee, please.|請給我一杯大杯咖啡。|lɑrdʒ
business|名詞|生意、商業|He started his own business.|他自己開始做生意。|ˋbɪznɪs
without|介系詞|沒有|I can't live without coffee.|沒有咖啡我活不下去。|wɪðˋaʊt
information|名詞|資訊|Where can I get more information?|哪裡可以得到更多資訊？|ˏɪnfɚˋmeʃən
open|動詞|打開；（形容詞）開著的|Can you open this bottle?|你可以打開這個瓶子嗎？|ˋopən
order|動詞|點餐、訂購；（名詞）順序|Are you ready to order?|你準備好點餐了嗎？|ˋɔrdɚ
government|名詞|政府|The government built a new hospital.|政府蓋了一間新醫院。|ˋgʌvɚnmənt
word|名詞|單字、話|How do you spell this word?|這個字怎麼拼？|wɝd
issue|名詞|議題、問題|This is a serious issue.|這是個嚴重的問題。|ˋɪʃu
market|名詞|市場|I buy vegetables at the market.|我在市場買菜。|ˋmɑrkɪt
pay|動詞|付錢；（名詞）薪水|Can I pay by card?|我可以刷卡嗎？|pe
build|動詞|建造|They want to build a new bridge.|他們想蓋一座新橋。|bɪld
hold|動詞|拿著、握住；舉辦|Can you hold my bag for a minute?|可以幫我拿一下包包嗎？|hold
service|名詞|服務|The service here is excellent.|這裡的服務很棒。|ˋsɝvɪs
against|介系詞|反對；靠著|Are you for or against the plan?|你贊成還是反對這個計畫？|əˋgɛnst
believe|動詞|相信|I don't believe his story.|我不相信他說的事。|bɪˋliv
second|形容詞|第二的；（名詞）秒|This is my second visit here.|這是我第二次來這裡。|ˋsɛkənd
though|連接詞|雖然|Though it was raining, we went out.|雖然在下雨，我們還是出門了。|ðo
yes|感嘆詞|是、好|Yes, I'd love to come.|好，我很想去。|jɛs
love|動詞|愛、很喜歡；（名詞）愛|I love this song.|我好喜歡這首歌。|lʌv
increase|動詞|增加；（名詞）增加|The company will increase prices next month.|公司下個月會漲價。|ɪnˋkris
job|名詞|工作、職業|She is looking for a job.|她正在找工作。|dʒɑb
plan|名詞|計畫；（動詞）計畫|What's your plan for the weekend?|你週末有什麼計畫？|plæn
result|名詞|結果|I'm waiting for the test results.|我在等檢查結果。|rɪˋzʌlt
away|副詞|離開、遠離|The station is two miles away.|車站在兩英里外。|əˋwe
example|名詞|例子|Can you give me an example?|你可以給我一個例子嗎？|ɪgˋzæmpəl
happen|動詞|發生|What will happen next?|接下來會發生什麼事？|ˋhæpən
offer|動詞|提供、主動提出；（名詞）提議|He offered me a ride home.|他主動說要載我回家。|ˋɔfɚ
young|形容詞|年輕的|They have two young children.|他們有兩個年幼的孩子。|jʌŋ
close|動詞|關上；（形容詞）近的|Please close the window.|請關上窗戶。|kloz
program|名詞|節目；程式；計畫|This is my favorite TV program.|這是我最喜歡的電視節目。|ˋprogræm
lead|動詞|帶領；導致|Who will lead the team?|誰會帶領這個團隊？|lid
buy|動詞|買|I want to buy a new phone.|我想買一支新手機。|baɪ
understand|動詞|理解、懂|I don't understand this question.|我不懂這個問題。|ˏʌndɚˋstænd
thank|動詞|感謝|I want to thank you for your help.|我想謝謝你的幫忙。|θæŋk
far|副詞|遠|How far is it to the airport?|到機場有多遠？|fɑr
today|副詞|今天|What are you going to do today?|你今天要做什麼？|təˋde
hour|名詞|小時|The flight takes three hours.|這趟飛行要三個小時。|aʊr
student|名詞|學生|He is a student at this school.|他是這所學校的學生。|ˋstudənt
face|名詞|臉；（動詞）面對|Wash your face before bed.|睡前要洗臉。|fes
hope|動詞|希望；（名詞）希望|I hope you feel better soon.|希望你快點好起來。|hop
idea|名詞|主意、想法|That's a great idea.|那是個好主意。|aɪˋdiə
cost|動詞|花費（錢）；（名詞）費用|How much does this cost?|這個多少錢？|kɔst
less|限定詞|較少的|I should eat less sugar.|我應該少吃糖。|lɛs
room|名詞|房間；空間|I'd like a room for two nights.|我想訂一個房間住兩晚。|rum
until|介系詞|直到|The shop is open until ten.|這家店開到十點。|ənˋtɪl
reason|名詞|理由、原因|Is there a reason you're late?|你遲到有什麼原因嗎？|ˋrizən
form|名詞|表格；形式；（動詞）形成|Please fill out this form.|請填寫這張表格。|fɔrm
spend|動詞|花（錢、時間）|I spend too much time on my phone.|我花太多時間在手機上。|spɛnd
head|名詞|頭；負責人|I hit my head on the door.|我的頭撞到門。|hɛd
car|名詞|車|I left my bag in the car.|我把包包留在車上了。|kɑr
learn|動詞|學習|I want to learn how to cook.|我想學做菜。|lɝn
level|名詞|程度、水準|What is your English level?|你的英文程度如何？|ˋlɛvəl
person|名詞|人|She is a very kind person.|她是個很親切的人。|ˋpɝsən
experience|名詞|經驗|Do you have any experience in sales?|你有任何銷售經驗嗎？|ɪkˋspɪrɪəns
once|副詞|一次；曾經|I go to the gym once a week.|我每週去一次健身房。|wʌns
member|名詞|成員、會員|Are you a member of this club?|你是這個俱樂部的會員嗎？|ˋmɛmbɚ
enough|限定詞|足夠的|We have enough food for everyone.|我們的食物夠所有人吃。|ɪˋnʌf
bad|形容詞|壞的、不好的|I had a bad dream last night.|我昨晚做了惡夢。|bæd
city|名詞|城市|Taipei is a busy city.|台北是個繁忙的城市。|ˋsətɪ
night|名詞|夜晚|I couldn't sleep last night.|我昨晚睡不著。|naɪt
able|形容詞|能夠的|Will you be able to come tomorrow?|你明天能來嗎？|ˋebəl
support|動詞|支持；（名詞）支持|My parents support my decision.|我的父母支持我的決定。|səˋpɔrt
whether|連接詞|是否|I don't know whether he is coming.|我不知道他是否會來。|ˋwɛðɚ
line|名詞|線；隊伍|There is a long line at the bank.|銀行排了很長的隊伍。|laɪn
present|名詞|禮物；（形容詞）目前的|I got a birthday present from him.|我收到他送的生日禮物。|ˋprɛzənt
side|名詞|邊、側面|The store is on the other side of the street.|那家店在街道的另一邊。|saɪd
quite|副詞|相當|The test was quite easy.|考試相當簡單。|kwaɪt
although|連接詞|雖然|Although he is rich, he lives simply.|雖然他很有錢，但過得很簡單。|ɔlˋðo
sure|形容詞|確定的|Are you sure about that?|你確定嗎？|ʃʊr
term|名詞|學期；用語；條款|The new term starts in September.|新學期九月開始。|tɝm
least|限定詞|最少的；（at least）至少|You need at least two hours.|你至少需要兩個小時。|list
age|名詞|年齡|We are the same age.|我們同年。|edʒ
low|形容詞|低的|The price is surprisingly low.|價格低得令人驚訝。|lo
speak|動詞|說（語言）、說話|Do you speak English?|你會說英文嗎？|spik
within|介系詞|在…之內|I'll reply within two days.|我會在兩天內回覆。|wɪˋðɪn
process|名詞|過程、程序|Learning a language is a slow process.|學語言是個緩慢的過程。|ˋprɑsɛs
public|形容詞|公共的、公開的|I usually use public transport.|我通常搭大眾運輸。|ˋpʌblɪk
often|副詞|常常|How often do you exercise?|你多常運動？|ˋɔfən
train|名詞|火車；（動詞）訓練|The train leaves at nine.|火車九點開。|tren
possible|形容詞|可能的|Is it possible to change the date?|有可能改日期嗎？|ˋpɑsəbəl
actually|副詞|其實、事實上|Actually, I don't like coffee.|其實我不喜歡咖啡。|ˋæktʃuəlɪ
rather|副詞|相當；寧願|It's rather cold in here.|這裡面相當冷。|ˋræðɚ
view|名詞|景色；看法|The room has a view of the sea.|這個房間看得到海。|vju
together|副詞|一起|Let's have lunch together.|我們一起吃午餐吧。|təˋgɛðɚ
consider|動詞|考慮；認為|Please consider my offer.|請考慮我的提議。|kənˋsɪdɚ
price|名詞|價格|The price includes tax.|價格含稅。|praɪs
parent|名詞|父親或母親|Every parent worries about their child.|每個父母都會擔心孩子。|ˋpɛrənt
hard|形容詞|困難的；硬的；（副詞）努力地|This question is hard.|這個問題很難。|hɑrd
party|名詞|派對；政黨|We're having a party on Saturday.|我們星期六要辦派對。|ˋpɑrtɪ
local|形容詞|當地的|I want to try the local food.|我想嚐嚐當地的食物。|ˋlokəl
control|動詞|控制；（名詞）控制|I can't control the volume.|我沒辦法控制音量。|kənˋtrol
already|副詞|已經|I have already eaten.|我已經吃過了。|ɔlˋrɛdɪ
concern|名詞|擔心、關心的事|Thank you for your concern.|謝謝你的關心。|kənˋsɝn
product|名詞|產品|Our new product is selling well.|我們的新產品賣得很好。|ˋprɑdəkt
lose|動詞|失去、弄丟；輸|Don't lose your ticket.|別弄丟你的票。|luz
story|名詞|故事|Tell me a story.|說個故事給我聽。|ˋstɔrɪ
almost|副詞|幾乎、差不多|Dinner is almost ready.|晚餐快好了。|ˋɔlˏmost
continue|動詞|繼續|Let's continue after lunch.|我們午餐後再繼續。|kənˋtɪnju
stand|動詞|站；忍受|We had to stand on the train.|我們在火車上只能站著。|stænd
whole|形容詞|整個的|He ate the whole pizza.|他吃掉了整個披薩。|hol
yet|副詞|還（沒）|I haven't finished yet.|我還沒做完。|jɛt
rate|名詞|比率；費率|The interest rate is going up.|利率正在上升。|ret
care|動詞|在乎；（名詞）照顧|I don't care what they think.|我不在乎他們怎麼想。|kɛr
expect|動詞|預期、期待|I didn't expect to see you here.|我沒想到會在這裡見到你。|ɪkˋspɛkt
effect|名詞|效果、影響|The medicine had no effect.|這個藥沒有效果。|ɪˋfɛkt
sort|名詞|種類；（動詞）分類|What sort of food do you like?|你喜歡哪一類的食物？|sɔrt
ever|副詞|曾經|Have you ever been to London?|你去過倫敦嗎？|ˋɛvɚ
anything|代名詞|任何事物|Do you need anything from the store?|你需要我從店裡買什麼嗎？|ˋɛnɪˏθɪŋ
cause|動詞|造成；（名詞）原因|Smoking can cause many diseases.|抽菸會造成許多疾病。|kɔz
fall|動詞|掉落、跌倒；（名詞）秋天|Be careful not to fall.|小心別跌倒。|fɔl
deal|動詞|處理（deal with）；（名詞）交易|I'll deal with it tomorrow.|我明天會處理這件事。|dil
water|名詞|水|Can I have a glass of water?|可以給我一杯水嗎？|ˋwɔtɚ
send|動詞|寄、傳送|Please send me the address.|請把地址傳給我。|sɛnd
allow|動詞|允許|Pets are not allowed here.|這裡不允許帶寵物。|əˋlaʊ
soon|副詞|不久、很快|I'll be back soon.|我很快就回來。|sun
watch|動詞|觀看；（名詞）手錶|We watch TV after dinner.|我們晚餐後看電視。|wɑtʃ
base|名詞|基礎、底部；（動詞）以…為根據|The lamp has a heavy base.|這盞燈的底座很重。|bes
probably|副詞|很可能|She is probably at home.|她很可能在家。|ˋprɑbəblɪ
suggest|動詞|建議|Can you suggest a good restaurant?|你可以推薦一家好餐廳嗎？|səˋdʒɛst
past|名詞|過去；（介系詞）經過|Don't worry about the past.|不要擔心過去的事。|pæst
power|名詞|力量、權力；電力|The power went out last night.|昨晚停電了。|ˋpaʊɚ
test|名詞|測驗、檢查；（動詞）測試|I have a math test tomorrow.|我明天有數學考試。|tɛst
visit|動詞|拜訪、參觀|I visit my grandmother every week.|我每週去看奶奶。|ˋvɪzɪt
center|名詞|中心|The shop is in the center of town.|這家店在市中心。|ˋsɛntɚ
grow|動詞|成長、種植|Children grow so fast.|孩子長得好快。|gro
nothing|代名詞|沒有東西、沒事|There is nothing in the fridge.|冰箱裡什麼都沒有。|ˋnʌθɪŋ
return|動詞|歸還、返回|I need to return this book.|我需要還這本書。|rɪˋtɝn
mother|名詞|母親|My mother is a good cook.|我媽媽很會煮飯。|ˋmʌðɚ
walk|動詞|走路；（名詞）散步|I walk my dog every evening.|我每天傍晚遛狗。|wɔk
matter|動詞|重要、有關係；（名詞）事情|It doesn't matter.|沒關係。|ˋmætɚ
mind|動詞|介意；（名詞）心思|Do you mind if I sit here?|你介意我坐這裡嗎？|maɪnd
value|名詞|價值|This ring has great value to me.|這枚戒指對我很有價值。|ˋvælju
office|名詞|辦公室|I'll be in the office until six.|我會在辦公室待到六點。|ˋɔfɪs
record|名詞|紀錄；（動詞）記錄、錄下|Keep a record of your spending.|記錄你的花費。|ˋrɛkɚd
stay|動詞|停留、待著|How long will you stay here?|你會在這裡待多久？|ste
force|動詞|強迫；（名詞）力量|You can't force him to eat.|你不能強迫他吃。|fɔrs
stop|動詞|停止；（名詞）站牌|Please stop talking.|請不要再說話了。|stɑp
several|限定詞|好幾個|I called you several times.|我打了好幾次電話給你。|ˋsɛvərəl
light|名詞|光、燈；（形容詞）輕的|Turn on the light, please.|請開燈。|laɪt
develop|動詞|發展、開發|We need to develop new skills.|我們需要培養新技能。|dɪˋvɛləp
remember|動詞|記得|I can't remember her name.|我想不起她的名字。|rɪˋmɛmbɚ
bit|名詞|一點點（a bit）|I'm a bit tired.|我有點累。|bɪt
share|動詞|分享、共用|Let's share a dessert.|我們分一份甜點吧。|ʃɛr
real|形容詞|真的、真實的|Is this bag made of real leather?|這個包包是真皮的嗎？|ril
answer|動詞|回答；（名詞）答案|Please answer my question.|請回答我的問題。|ˋænsɚ
sit|動詞|坐|Can I sit next to you?|我可以坐你旁邊嗎？|sɪt
figure|名詞|數字；人物；（figure out）想出|The sales figures look good.|銷售數字看起來不錯。|ˋfɪgjɚ
letter|名詞|信；字母|I got a letter from my old teacher.|我收到以前老師寫的信。|ˋlɛtɚ
decide|動詞|決定|I can't decide what to wear.|我無法決定要穿什麼。|dɪˋsaɪd
language|名詞|語言|How many languages can you speak?|你會說幾種語言？|ˋlæŋgwɪdʒ
subject|名詞|科目；主題|Math was my favorite subject.|數學是我最喜歡的科目。|ˋsʌbdʒɪkt
class|名詞|課、班級|My class starts at nine.|我的課九點開始。|klæs
development|名詞|發展、開發|Sleep is important for a child's development.|睡眠對孩子的發展很重要。|dɪˋvɛləpmənt
town|名詞|城鎮|I grew up in a small town.|我在小鎮長大。|taʊn
half|名詞|一半|Cut the apple in half.|把蘋果切成兩半。|hæf
minute|名詞|分鐘|Wait a minute, please.|請等一下。|ˋmɪnɪt
food|名詞|食物|The food here is really good.|這裡的食物很好吃。|fud
break|動詞|打破、弄壞；（名詞）休息|Be careful not to break the glass.|小心別打破玻璃杯。|brek
clear|形容詞|清楚的；（動詞）清除|Your explanation was very clear.|你的解釋很清楚。|klɪr
future|名詞|未來|What do you want to do in the future?|你未來想做什麼？|ˋfjutʃɚ
either|限定詞|兩者之一；也（不）|You can take either road.|兩條路你走哪一條都可以。|ˋiðɚ
ago|副詞|…之前|We met ten years ago.|我們十年前認識的。|əˋgo
per|介系詞|每一|It costs ten dollars per person.|每人十美元。|pɝ
remain|動詞|保持、仍然是|Please remain seated.|請繼續坐著。|rɪˋmen
top|名詞|頂端|Write your name at the top of the page.|在頁面最上方寫你的名字。|tɑp
among|介系詞|在…之中|She was sitting among her friends.|她坐在朋友之中。|əˋmʌŋ
win|動詞|贏|Who do you think will win?|你覺得誰會贏？|wɪn
color|名詞|顏色|What color is your car?|你的車是什麼顏色？|ˋkʌlɚ
involve|動詞|包含、牽涉|The job involves a lot of travel.|這份工作需要常常出差。|ɪnˋvɑlv
reach|動詞|到達；伸手搆到|We will reach the hotel by noon.|我們中午前會到飯店。|ritʃ
social|形容詞|社會的、社交的|He has a busy social life.|他的社交生活很忙碌。|ˋsoʃəl
period|名詞|時期、一段時間|It was a difficult period for us.|那是我們的一段艱難時期。|ˋpɪrɪəd
across|介系詞|橫越、在…對面|The bank is across the street.|銀行在對街。|əˋkrɔs
note|名詞|筆記、便條；（動詞）注意|I left a note on your desk.|我在你桌上留了便條。|not
history|名詞|歷史|I love reading about history.|我喜歡閱讀歷史。|ˋhɪstərɪ
create|動詞|創造|We want to create more jobs.|我們想創造更多工作機會。|krɪˋet
drive|動詞|開車|Can you drive me to the station?|你可以開車載我去車站嗎？|draɪv
along|介系詞|沿著|We walked along the river.|我們沿著河邊散步。|əˋlɔŋ
type|名詞|類型；（動詞）打字|What type of music do you play?|你演奏哪種類型的音樂？|taɪp
sound|名詞|聲音；（動詞）聽起來|What's that sound?|那是什麼聲音？|saʊnd
eye|名詞|眼睛|Something is in my eye.|有東西跑進我的眼睛。|aɪ
music|名詞|音樂|What music do you listen to?|你聽什麼音樂？|ˋmjuzɪk
game|名詞|遊戲、比賽|Let's play a game.|我們來玩遊戲吧。|gem
political|形容詞|政治的|They have different political views.|他們的政治觀點不同。|pəˋlɪtɪkəl
free|形容詞|免費的；有空的；自由的|Are you free this evening?|你今天傍晚有空嗎？|fri
receive|動詞|收到|Did you receive my email?|你有收到我的電子郵件嗎？|rɪˋsiv
moment|名詞|片刻、時刻|Just a moment, please.|請稍等一下。|ˋmomənt
sale|名詞|銷售；特賣|These shoes are on sale.|這雙鞋正在特價。|sel
policy|名詞|政策、規定|What is your return policy?|你們的退貨規定是什麼？|ˋpɑləsɪ
further|副詞|更遠、進一步|I can't walk any further.|我再也走不動了。|ˋfɝðɚ
body|名詞|身體|Swimming is good for your body.|游泳對身體很好。|ˋbɑdɪ
require|動詞|需要、要求|This job requires good English.|這份工作需要良好的英文。|rɪˋkwaɪr
wait|動詞|等待|I'll wait for you outside.|我會在外面等你。|wet
general|形容詞|一般的、大致的|He gave me some general advice.|他給我一些大方向的建議。|ˋdʒɛnərəl
appear|動詞|出現；似乎|A message will appear on the screen.|螢幕上會出現一則訊息。|əˋpɪr
toward|介系詞|朝向|She walked toward the door.|她朝門口走去。|təˋwɔrd
team|名詞|團隊、隊伍|Our team won the game.|我們隊贏了比賽。|tim
easy|形容詞|容易的|This recipe is very easy.|這個食譜很簡單。|ˋizɪ
individual|形容詞|個別的；（名詞）個人|Each child needs individual attention.|每個孩子都需要個別的關注。|ˏɪndəˋvɪdʒuəl
full|形容詞|滿的；吃飽的|I'm full, thank you.|我吃飽了，謝謝。|fʊl
black|形容詞|黑色的|He always wears a black coat.|他總是穿一件黑色外套。|blæk
sense|名詞|感覺；道理|Does this make sense?|這樣說得通嗎？|sɛns
perhaps|副詞|也許|Perhaps we should leave now.|也許我們現在該走了。|pɚˋhæps
add|動詞|增加、加上|Add some salt to the soup.|在湯裡加點鹽。|æd
rule|名詞|規則|You broke the rules.|你違反了規則。|rul
pass|動詞|通過；遞給|I hope I pass the exam.|我希望能通過考試。|pæs
produce|動詞|生產、製造|This farm produces milk.|這座農場生產牛奶。|prəˋdus
sell|動詞|賣|Do you sell stamps?|你們有賣郵票嗎？|sɛl
short|形容詞|短的；矮的|I took a short nap.|我小睡了一下。|ʃɔrt
agree|動詞|同意|I agree with you.|我同意你的看法。|əˋgri
law|名詞|法律|It is against the law.|這是違法的。|lɔ
everything|代名詞|每件事、一切|Everything is ready.|一切都準備好了。|ˋɛvrɪˏθɪŋ
research|名詞|研究|She is doing research on sleep.|她正在做睡眠研究。|ˋrisɝtʃ
cover|動詞|覆蓋；（名詞）封面|Cover the pot and wait.|蓋上鍋子，然後等待。|ˋkʌvɚ
paper|名詞|紙；報告|I need a piece of paper.|我需要一張紙。|ˋpepɚ
position|名詞|位置；職位；立場|She has a good position in the company.|她在公司有很好的職位。|pəˋzɪʃən
near|介系詞|靠近|I live near the station.|我住在車站附近。|nɪr
human|形容詞|人類的；（名詞）人類|It was a human mistake.|那是人為的錯誤。|ˋhjumən
computer|名詞|電腦|My computer is very slow today.|我的電腦今天很慢。|kəmˋpjutɚ
situation|名詞|情況|This is a difficult situation.|這是個困難的情況。|ˏsɪtʃuˋeʃən
staff|名詞|全體員工|The staff here are very friendly.|這裡的員工很友善。|stæf
activity|名詞|活動|What is your favorite outdoor activity?|你最喜歡的戶外活動是什麼？|ækˋtɪvətɪ
film|名詞|電影|We saw a French film last night.|我們昨晚看了一部法國電影。|fɪlm
morning|名詞|早上|I drink tea in the morning.|我早上喝茶。|ˋmɔrnɪŋ
war|名詞|戰爭|My grandfather fought in the war.|我爺爺參加過那場戰爭。|wɔr
account|名詞|帳戶、帳號|I want to open a bank account.|我想開一個銀行帳戶。|əˋkaʊnt
shop|名詞|商店；（動詞）購物|There is a coffee shop on the corner.|轉角有一家咖啡店。|ʃɑp
major|形容詞|主要的、重大的|Traffic is a major problem here.|交通是這裡的大問題。|ˋmedʒɚ
someone|代名詞|某人|Someone left a bag here.|有人把包包留在這裡。|ˋsʌmˏwʌn
above|介系詞|在…上方|The clock is above the door.|時鐘在門的上方。|əˋbʌv
design|動詞|設計；（名詞）設計|She designs clothes for children.|她設計童裝。|dɪˋzaɪn
event|名詞|活動、事件|The event starts at noon.|活動中午開始。|ɪˋvɛnt
special|形容詞|特別的|Today is a special day.|今天是特別的日子。|ˋspɛʃəl
sometimes|副詞|有時候|I sometimes work on Saturdays.|我有時候星期六要上班。|ˋsʌmˏtaɪmz
condition|名詞|狀況；條件|The car is in good condition.|這台車的車況很好。|kənˋdɪʃən
carry|動詞|搬、攜帶|Can you help me carry these boxes?|可以幫我搬這些箱子嗎？|ˋkærɪ
choose|動詞|選擇|You can choose any color.|你可以選任何顏色。|tʃuz
father|名詞|父親|My father likes fishing.|我爸爸喜歡釣魚。|ˋfɑðɚ
decision|名詞|決定|It was a hard decision.|那是個困難的決定。|dɪˋsɪʒən
table|名詞|桌子；表格|Dinner is on the table.|晚餐在桌上了。|ˋtebəl
certain|形容詞|確定的；某些|I'm not certain about the date.|我不確定日期。|ˋsɝtən
forward|副詞|向前|Please move forward.|請往前移動。|ˋfɔrwɚd
main|形容詞|主要的|What is the main idea of the story?|這個故事的主旨是什麼？|men
die|動詞|死亡|Plants die without water.|植物沒有水會死。|daɪ
bear|動詞|忍受；（名詞）熊|I can't bear this heat.|我受不了這種熱。|bɛr
cut|動詞|切、剪；削減|Cut the cake into eight pieces.|把蛋糕切成八塊。|kʌt
describe|動詞|描述|Can you describe the man?|你可以描述那個男人嗎？|dɪˋskraɪb
himself|代名詞|他自己|He made dinner by himself.|他自己做了晚餐。|hɪmˋsɛlf
available|形容詞|可取得的、有空的|Is this seat available?|這個位子有人坐嗎？|əˋveləbəl
especially|副詞|尤其、特別|I love fruit, especially mangoes.|我喜歡水果，尤其是芒果。|əˋspɛʃlɪ
strong|形容詞|強壯的；濃的|He is strong enough to lift this box.|他夠強壯，搬得動這個箱子。|strɔŋ
rise|動詞|上升|Prices continue to rise.|物價持續上漲。|raɪz
girl|名詞|女孩|The girl in the red dress is my niece.|穿紅色洋裝的女孩是我姪女。|gɝl
maybe|副詞|也許、可能|Maybe he forgot.|也許他忘了。|ˋmebɪ
community|名詞|社區、社群|She helps in her local community.|她在當地社區幫忙。|kəˋmjunətɪ
else|副詞|其他、另外|Would you like anything else?|你還要別的嗎？|ɛls
particular|形容詞|特定的、特別的|Are you looking for a particular book?|你在找特定的書嗎？|pɚˋtɪkjəlɚ
role|名詞|角色|She plays an important role in the team.|她在團隊中扮演重要的角色。|rol
join|動詞|加入|Would you like to join us?|你想加入我們嗎？|dʒɔɪn
difficult|形容詞|困難的|It's difficult to say no to her.|很難拒絕她。|ˋdɪfɪkəlt
please|感嘆詞|請；（動詞）使高興|Two coffees, please.|請給我兩杯咖啡。|pliz
detail|名詞|細節|Tell me every detail.|把每個細節都告訴我。|ˋditel
difference|名詞|差別|What's the difference between these two?|這兩個有什麼差別？|ˋdɪfərəns
action|名詞|行動|We need to take action now.|我們現在必須採取行動。|ˋækʃən
health|名詞|健康|Smoking is bad for your health.|抽菸有害健康。|hɛlθ
eat|動詞|吃|What do you want to eat?|你想吃什麼？|it
step|名詞|步驟；腳步|The first step is to turn it on.|第一步是把它打開。|stɛp
true|形容詞|真的、真實的|Is it true that you're moving?|你要搬家是真的嗎？|tru
phone|名詞|電話、手機|My phone is out of battery.|我的手機沒電了。|fon
themselves|代名詞|他們自己|The children dressed themselves.|孩子們自己穿好了衣服。|ðəmˋsɛlvz
draw|動詞|畫；拉|Can you draw a map for me?|你可以幫我畫張地圖嗎？|drɔ
white|形容詞|白色的|She wore a white dress.|她穿了一件白色洋裝。|waɪt
date|名詞|日期；約會|What's the date today?|今天幾號？|det
practice|動詞|練習；（名詞）練習|I practice the piano every day.|我每天練鋼琴。|ˋpræktɪs
model|名詞|型號、模型；模特兒|This is the latest model.|這是最新的型號。|ˋmɑdəl
raise|動詞|舉起；提高；養育|Raise your hand if you agree.|同意的話請舉手。|rez
customer|名詞|顧客|The customer wants a refund.|顧客想要退款。|ˋkʌstəmɚ
front|名詞|前面|There is a tree in front of the house.|房子前面有一棵樹。|frʌnt
explain|動詞|解釋|Can you explain this to me?|你可以解釋這個給我聽嗎？|ɪkˋsplen
door|名詞|門|Someone is at the door.|有人在門口。|dɔr
outside|副詞|在外面|It's cold outside.|外面很冷。|aʊtˋsaɪd
behind|介系詞|在…後面|The parking lot is behind the building.|停車場在大樓後面。|bɪˋhaɪnd
economic|形容詞|經濟的|The country has economic problems.|這個國家有經濟問題。|ˏɛkəˋnɑmɪk
site|名詞|地點；網站|This is the site of the new school.|這裡是新學校的地點。|saɪt
approach|名詞|方法；（動詞）接近|Let's try a different approach.|我們試試不同的方法。|əˋprotʃ
teacher|名詞|老師|My teacher gave me good advice.|我的老師給了我很好的建議。|ˋtitʃɚ
land|名詞|土地；（動詞）降落|They bought some land near the sea.|他們在海邊買了一些土地。|lænd
charge|動詞|充電；收費；（名詞）費用|I need to charge my phone.|我的手機需要充電。|tʃɑrdʒ
finally|副詞|終於、最後|We finally found the hotel.|我們終於找到飯店了。|ˋfaɪnəlɪ
sign|動詞|簽名；（名詞）標誌|Please sign here.|請在這裡簽名。|saɪn
claim|動詞|聲稱；領取|He claims that he saw a ghost.|他聲稱自己看到鬼。|klem
relationship|名詞|關係|I have a good relationship with my boss.|我和主管的關係很好。|rɪˋleʃənˏʃɪp
travel|動詞|旅行|I love to travel by train.|我喜歡搭火車旅行。|ˋtrævəl
enjoy|動詞|享受、喜歡|Did you enjoy the movie?|你喜歡那部電影嗎？|ɪnˋdʒɔɪ
death|名詞|死亡|His death was a shock to everyone.|他的死讓大家都很震驚。|dɛθ
nice|形容詞|好的、親切的|Your parents are so nice.|你的父母人真好。|naɪs
amount|名詞|數量、金額|We spent a large amount of money.|我們花了一大筆錢。|əˋmaʊnt
improve|動詞|改善、進步|I want to improve my English.|我想提升我的英文。|ɪmˋpruv
picture|名詞|圖片、照片|Can you take a picture of us?|你可以幫我們拍張照嗎？|ˋpɪktʃɚ
boy|名詞|男孩|The boy is playing with his dog.|男孩正在和他的狗玩。|bɔɪ
regard|動詞|視為、看待|I regard him as a good friend.|我把他當成好朋友。|rɪˋgɑrd
organization|名詞|組織、機構|She works for a health organization.|她在一個健康組織工作。|ˏɔrgənəˋzeʃən
happy|形容詞|快樂的|You look happy today.|你今天看起來很開心。|ˋhæpɪ
couple|名詞|一對、情侶；（a couple of）幾個|The couple next door is moving out.|隔壁那對夫妻要搬走了。|ˋkʌpəl
act|動詞|行動、表現；演戲|He acts like a child sometimes.|他有時候表現得像個孩子。|ækt
range|名詞|範圍|What is your price range?|你的價格範圍是多少？|rendʒ
quality|名詞|品質|The quality of this bag is good.|這個包包的品質很好。|ˋkwɑlətɪ
project|名詞|專案、計畫|We finished the project on time.|我們準時完成了專案。|ˋprɑdʒɛkt
round|形容詞|圓的|We bought a round table.|我們買了一張圓桌。|raʊnd
opportunity|名詞|機會|This is a great opportunity for you.|這對你是個很好的機會。|ˏɑpɚˋtunətɪ
road|名詞|路|The road is closed today.|這條路今天封閉。|rod
accord|名詞|根據（according to）；協議|According to the news, it will rain.|根據新聞，會下雨。|əˋkɔrd
list|名詞|清單|I made a shopping list.|我列了一張購物清單。|lɪst
wish|動詞|希望；（名詞）願望|I wish I had more free time.|真希望我有更多空閒時間。|wɪʃ
therefore|副詞|因此|He was sick and therefore stayed home.|他生病了，因此待在家。|ˋðɛrˏfɔr
wear|動詞|穿、戴|What should I wear to the party?|我該穿什麼去派對？|wɛr
fund|名詞|資金、基金|We need more funds for this project.|這個專案需要更多資金。|fʌnd
rest|動詞|休息；（名詞）其餘|You need to rest.|你需要休息。|rɛst
kid|名詞|小孩|The kids are at school.|孩子們在學校。|kɪd
industry|名詞|產業|She works in the fashion industry.|她在時尚產業工作。|ˋɪndəstrɪ
education|名詞|教育|Education is important for everyone.|教育對每個人都很重要。|ˏɛdʒʊˋkeʃən
measure|動詞|測量；（名詞）措施|Please measure the window first.|請先量一下窗戶。|ˋmɛʒɚ
kill|動詞|殺死|The cold weather killed my plants.|寒冷的天氣害死了我的植物。|kɪl
serve|動詞|供應、服務|They serve breakfast until ten.|他們供應早餐到十點。|sɝv
likely|形容詞|可能的|It is likely to rain tomorrow.|明天很可能會下雨。|ˋlaɪklɪ
certainly|副詞|當然、一定|I will certainly be there.|我一定會到。|ˋsɝtənlɪ
national|形容詞|國家的、全國的|Today is a national holiday.|今天是國定假日。|ˋnæʃənəl
itself|代名詞|它自己|The door closed by itself.|門自己關上了。|ɪtˋsɛlf
teach|動詞|教|Can you teach me how to swim?|你可以教我游泳嗎？|titʃ
field|名詞|田野、場地；領域|The children ran across the field.|孩子們跑過田野。|fild
security|名詞|安全、保全|Airport security was very strict.|機場安檢非常嚴格。|sɪˋkjʊrətɪ
air|名詞|空氣|Let's get some fresh air.|我們去呼吸點新鮮空氣吧。|ɛr
benefit|名詞|好處、福利|One benefit of this job is the free lunch.|這份工作的好處之一是免費午餐。|ˋbɛnəfɪt
trade|名詞|貿易；（動詞）交換|Trade between the two countries is growing.|兩國之間的貿易正在成長。|tred
risk|名詞|風險|I don't want to take that risk.|我不想冒那個險。|rɪsk
news|名詞|新聞、消息|I have some good news for you.|我有好消息要告訴你。|nuz
standard|名詞|標準|This hotel has high standards.|這家飯店的標準很高。|ˋstændɚd
vote|動詞|投票；（名詞）選票|Who did you vote for?|你投給誰？|vot
percent|名詞|百分之…|Twenty percent of the students were absent.|百分之二十的學生缺席。|pɚˋsɛnt
focus|動詞|專注|I can't focus with this noise.|這麼吵，我沒辦法專心。|ˋfokəs
stage|名詞|階段；舞台|The singer walked onto the stage.|歌手走上舞台。|stedʒ
space|名詞|空間；太空|There isn't enough space for a sofa.|空間不夠放沙發。|spes
instead|副詞|作為替代、反而|I don't drink coffee. I drink tea instead.|我不喝咖啡，改喝茶。|ɪnˋstɛd
realize|動詞|意識到、發現|I didn't realize it was so late.|我沒發現已經這麼晚了。|ˋriəˏlaɪz
usually|副詞|通常|I usually get up at seven.|我通常七點起床。|ˋjuʒuəlɪ
data|名詞|資料、數據|We need to check the data again.|我們需要再檢查一次數據。|ˋdetə
single|形容詞|單一的；單身的|I'd like a single room.|我要一間單人房。|ˋsɪŋgəl
address|名詞|地址；（動詞）處理|What is your home address?|你家的地址是什麼？|əˋdrɛs
performance|名詞|表演；表現|The performance lasted two hours.|表演持續了兩個小時。|pɚˋfɔrməns
chance|名詞|機會；可能性|Please give me one more chance.|請再給我一次機會。|tʃæns
accept|動詞|接受|Do you accept credit cards?|你們接受信用卡嗎？|əkˋsɛpt
society|名詞|社會|We live in a modern society.|我們生活在現代社會。|səˋsaɪətɪ
technology|名詞|科技|Technology changes very quickly.|科技變化得很快。|tɛkˋnɑlədʒɪ
mention|動詞|提到|Did he mention my name?|他有提到我的名字嗎？|ˋmɛnʃən
choice|名詞|選擇|You made the right choice.|你做了正確的選擇。|tʃɔɪs
save|動詞|儲蓄、節省；拯救|I'm trying to save money.|我正在努力存錢。|sev
common|形容詞|常見的；共同的|This is a very common mistake.|這是很常見的錯誤。|ˋkɑmən
culture|名詞|文化|I want to learn about your culture.|我想了解你們的文化。|ˋkʌltʃɚ
total|名詞|總數；（形容詞）總共的|The total comes to fifty dollars.|總共是五十美元。|ˋtotəl
demand|名詞|需求；（動詞）要求|There is a high demand for nurses.|護理師的需求很大。|dɪˋmænd
material|名詞|材料|What material is this shirt made of?|這件襯衫是什麼材質？|məˋtɪrɪəl
limit|名詞|限制；（動詞）限制|What is the speed limit here?|這裡的速限是多少？|ˋlɪmɪt
listen|動詞|聽|Listen to me carefully.|仔細聽我說。|ˋlɪsən
due|形容詞|到期的；預定的|The report is due on Friday.|報告星期五要交。|du
wrong|形容詞|錯誤的|I got on the wrong bus.|我搭錯公車了。|rɔŋ
foot|名詞|腳|My left foot hurts.|我的左腳會痛。|fʊt
effort|名詞|努力|Thank you for all your effort.|謝謝你付出的努力。|ˋɛfɚt
attention|名詞|注意|Please pay attention to the signs.|請注意標誌。|əˋtɛnʃən
upon|介系詞|在…之上；一…就|Once upon a time, there was a king.|很久很久以前，有一位國王。|əˋpɑn
check|動詞|檢查；（名詞）帳單|Please check your email.|請查看你的電子郵件。|tʃɛk
complete|動詞|完成；（形容詞）完整的|Please complete this form.|請填完這張表格。|kəmˋplit
lie|動詞|說謊；躺|Don't lie to me.|不要對我說謊。|laɪ
pick|動詞|挑選；（pick up）接、撿起|I'll pick you up at six.|我六點去接你。|pɪk
reduce|動詞|減少|We need to reduce our costs.|我們需要降低成本。|rɪˋdus
personal|形容詞|個人的、私人的|Can I ask you a personal question?|我可以問你一個私人問題嗎？|ˋpɝsənəl
ground|名詞|地面|The ground is wet after the rain.|下雨後地面是濕的。|graʊnd
animal|名詞|動物|What is your favorite animal?|你最喜歡什麼動物？|ˋænəməl
arrive|動詞|到達|What time does the train arrive?|火車幾點到？|əˋraɪv
patient|名詞|病人；（形容詞）有耐心的|The doctor is with a patient.|醫生正在看病人。|ˋpeʃənt
current|形容詞|目前的|What is your current address?|你目前的地址是什麼？|ˋkɝənt
century|名詞|世紀|This church was built in the last century.|這座教堂建於上個世紀。|ˋsɛntʃərɪ
evidence|名詞|證據|There is no evidence that he did it.|沒有證據顯示是他做的。|ˋɛvədəns
exist|動詞|存在|Do you think ghosts exist?|你認為鬼存在嗎？|ɪgˋzɪst
similar|形容詞|相似的|Our ideas are very similar.|我們的想法很相似。|ˋsɪməlɚ
fight|動詞|打架、對抗；（名詞）爭吵|My brothers fight all the time.|我弟弟們老是打架。|faɪt
leader|名詞|領導者|She is a strong leader.|她是個有能力的領導者。|ˋlidɚ
fine|形容詞|好的、沒事的；（名詞）罰款|Don't worry, I'm fine.|別擔心，我沒事。|faɪn
street|名詞|街道|The street is full of people.|街上都是人。|strit
former|形容詞|以前的|I met my former boss yesterday.|我昨天遇到以前的主管。|ˋfɔrmɚ
contact|動詞|聯絡；（名詞）聯絡|Please contact me if you have questions.|有問題請聯絡我。|ˋkɑntækt
particularly|副詞|特別地|I'm not particularly hungry.|我不是特別餓。|pɚˋtɪkjəlɚlɪ
wife|名詞|妻子|My wife is a dentist.|我太太是牙醫。|waɪf
sport|名詞|運動|What sport do you play?|你做什麼運動？|spɔrt
prepare|動詞|準備|I need to prepare for the meeting.|我需要為會議做準備。|prɪˋpɛr
discuss|動詞|討論|Let's discuss this tomorrow.|我們明天討論這件事吧。|dɪˋskʌs
response|名詞|回應|I'm still waiting for a response.|我還在等回覆。|rɪˋspɑns
voice|名詞|嗓音|She has a beautiful voice.|她的聲音很好聽。|vɔɪs
piece|名詞|一塊、一片|Would you like a piece of cake?|你想來一塊蛋糕嗎？|pis
finish|動詞|完成、結束|What time do you finish work?|你幾點下班？|ˋfɪnɪʃ
suppose|動詞|猜想；（be supposed to）應該|I suppose you are right.|我想你是對的。|səˋpoz
apply|動詞|申請；適用|I want to apply for this job.|我想應徵這份工作。|əˋplaɪ
president|名詞|總統；總裁|The president gave a speech.|總統發表了演說。|ˋprɛzədənt
fire|名詞|火、火災；（動詞）解雇|The fire started in the kitchen.|火是從廚房燒起來的。|faɪr
compare|動詞|比較|Compare the prices before you buy.|買之前先比較價格。|kəmˋpɛr
court|名詞|法院；球場|He has to go to court next week.|他下週必須出庭。|kɔrt
police|名詞|警察|Someone called the police.|有人報了警。|pəˋlis
store|名詞|商店；（動詞）儲存|The store closes at nine.|這家店九點關門。|stɔr
poor|形容詞|貧窮的；差的|He grew up in a poor family.|他在貧窮的家庭長大。|pʊr
knowledge|名詞|知識|She has a good knowledge of history.|她的歷史知識很豐富。|ˋnɑlɪdʒ
laugh|動詞|笑|His jokes always make me laugh.|他的笑話總是讓我笑。|læf
arm|名詞|手臂|He broke his arm last month.|他上個月摔斷了手臂。|ɑrm
heart|名詞|心、心臟|Running is good for your heart.|跑步對心臟很好。|hɑrt
source|名詞|來源|Milk is a good source of calcium.|牛奶是很好的鈣質來源。|sɔrs
employee|名詞|員工|The company has fifty employees.|這家公司有五十名員工。|ˏɛmplɔɪˋi
manage|動詞|管理；設法做到|She manages a small hotel.|她管理一間小飯店。|ˋmænɪdʒ
simply|副詞|只是、簡單地|Simply add hot water.|只要加熱水就好。|ˋsɪmplɪ
bank|名詞|銀行；河岸|Is there a bank around here?|這附近有銀行嗎？|bæŋk
firm|名詞|公司；（形容詞）堅固的|He works for a law firm.|他在一家律師事務所工作。|fɝm
cell|名詞|細胞|Your skin makes new cells every day.|你的皮膚每天都會產生新細胞。|sɛl
article|名詞|文章|I read an interesting article today.|我今天讀到一篇有趣的文章。|ˋɑrtɪkəl
fast|形容詞|快的|He is a fast runner.|他跑得很快。|fæst
attack|動詞|攻擊；（名詞）攻擊|The dog tried to attack me.|那隻狗想攻擊我。|əˋtæk
foreign|形容詞|外國的|Can you speak any foreign languages?|你會說任何外語嗎？|ˋfɔrɪn
surprise|名詞|驚喜、意外|I have a surprise for you.|我有個驚喜要給你。|sɚˋpraɪz
feature|名詞|特色、功能|This phone has many useful features.|這支手機有很多實用的功能。|ˋfitʃɚ
factor|名詞|因素|Price is an important factor.|價格是重要的因素。|ˋfæktɚ
pretty|副詞|相當；（形容詞）漂亮的|The food was pretty good.|食物滿好吃的。|ˋprɪtɪ
recently|副詞|最近|Have you seen him recently?|你最近有見到他嗎？|ˋrisəntlɪ
affect|動詞|影響|Lack of sleep can affect your mood.|睡眠不足會影響心情。|əˋfɛkt
drop|動詞|掉落；（名詞）一滴|Don't drop the plates.|別把盤子摔了。|drɑp
recent|形容詞|最近的|This is a recent photo of my son.|這是我兒子最近的照片。|ˋrisənt
relate|動詞|有關聯|This question relates to your job.|這個問題和你的工作有關。|rɪˋlet
official|形容詞|官方的、正式的|Please check the official website.|請查看官方網站。|əˋfɪʃəl
financial|形容詞|財務的|He gave me some financial advice.|他給了我一些理財建議。|faɪˋnænʃəl
miss|動詞|想念；錯過|I miss my family.|我想念我的家人。|mɪs
art|名詞|藝術|I study art at college.|我在大學讀藝術。|ɑrt
campaign|名詞|活動、宣傳|They started a campaign to save water.|他們發起了節約用水的活動。|kæmˋpen
private|形容詞|私人的|This is a private conversation.|這是私人對話。|ˋpraɪvɪt
pause|動詞|暫停；（名詞）停頓|Can you pause the movie?|可以暫停電影嗎？|pɔz
everyone|代名詞|每個人|Everyone is waiting for you.|大家都在等你。|ˋɛvrɪˏwʌn
forget|動詞|忘記|Don't forget your keys.|別忘了你的鑰匙。|fɚˋgɛt
page|名詞|頁|Please turn to page ten.|請翻到第十頁。|pedʒ
worry|動詞|擔心|Don't worry about it.|別擔心那件事。|ˋwɝɪ
summer|名詞|夏天|It's very hot here in summer.|這裡夏天非常熱。|ˋsʌmɚ
drink|動詞|喝；（名詞）飲料|Drink more water.|多喝水。|drɪŋk
opinion|名詞|意見|What is your opinion?|你的意見是什麼？|əˋpɪnjən
park|名詞|公園；（動詞）停車|Where can I park my car?|我可以把車停在哪裡？|pɑrk
represent|動詞|代表|He will represent our school.|他將代表我們學校。|ˏrɛprɪˋzɛnt
key|名詞|鑰匙；關鍵|I left my key at home.|我把鑰匙忘在家裡了。|ki
inside|介系詞|在…裡面|It's warmer inside the house.|屋子裡比較暖和。|ɪnˋsaɪd
manager|名詞|經理|Can I speak to the manager?|我可以和經理談談嗎？|ˋmænɪdʒɚ
international|形容詞|國際的|This is an international airport.|這是國際機場。|ˏɪntɚˋnæʃənəl
contain|動詞|包含、含有|Does this contain nuts?|這個含有堅果嗎？|kənˋten
notice|動詞|注意到；（名詞）通知|Did you notice her new haircut?|你有注意到她的新髮型嗎？|ˋnotɪs
wonder|動詞|想知道|I wonder where he is.|我想知道他在哪裡。|ˋwʌndɚ
nature|名詞|大自然；本質|I enjoy being in nature.|我喜歡待在大自然裡。|ˋnetʃɚ
structure|名詞|結構|The structure of the building is strong.|這棟建築的結構很穩固。|ˋstrʌktʃɚ
section|名詞|部分、區域|The fruit section is over there.|水果區在那邊。|ˋsɛkʃən
myself|代名詞|我自己|I made this cake myself.|這個蛋糕是我自己做的。|maɪˋsɛlf
exactly|副詞|正好、確切地|That's exactly what I need.|那正是我需要的。|ɪgˋzæktlɪ
plant|名詞|植物；（動詞）種植|Can you water my plants?|你可以幫我的植物澆水嗎？|plænt
paint|動詞|粉刷、畫；（名詞）油漆|We're going to paint the kitchen.|我們要粉刷廚房。|pent
worker|名詞|工人、工作者|The workers are fixing the road.|工人正在修路。|ˋwɝkɚ
press|動詞|按、壓；（名詞）新聞界|Press this button to start.|按這個按鈕開始。|prɛs
whatever|代名詞|無論什麼|You can eat whatever you like.|你想吃什麼都可以。|wɑtˋɛvɚ
necessary|形容詞|必要的|Is it necessary to book a table?|需要訂位嗎？|ˋnɛsəˏsɛrɪ
region|名詞|地區|This region is famous for its tea.|這個地區以茶聞名。|ˋridʒən
growth|名詞|成長|The company had strong growth last year.|公司去年成長很多。|groθ
evening|名詞|傍晚、晚上|What are you doing this evening?|你今天晚上要做什麼？|ˋivnɪŋ
influence|名詞|影響；（動詞）影響|My teacher had a big influence on me.|我的老師對我影響很大。|ˋɪnfluəns
respect|動詞|尊重；（名詞）尊重|I respect your decision.|我尊重你的決定。|rɪˋspɛkt
various|形容詞|各種的|We talked about various topics.|我們聊了各種話題。|ˋvɛrɪəs
catch|動詞|抓住；趕上|I have to catch the last train.|我必須趕上末班車。|kætʃ
thus|副詞|因此|He was late and thus missed the train.|他遲到了，因此沒趕上火車。|ðʌs
skill|名詞|技能|Cooking is a useful skill.|做菜是實用的技能。|skɪl
attempt|名詞|嘗試；（動詞）嘗試|He passed on his second attempt.|他第二次嘗試就通過了。|əˋtɛmpt
son|名詞|兒子|Their son is five years old.|他們的兒子五歲。|sʌn
simple|形容詞|簡單的|The answer is quite simple.|答案相當簡單。|ˋsɪmpəl
medium|形容詞|中等的|I'd like a medium size, please.|請給我中號。|ˋmidɪəm
average|形容詞|平均的、普通的|The average age here is forty.|這裡的平均年齡是四十歲。|ˋævərɪdʒ
stock|名詞|庫存；股票|Sorry, that size is out of stock.|抱歉，那個尺寸缺貨。|stɑk
management|名詞|管理|She is studying hotel management.|她正在讀飯店管理。|ˋmænɪdʒmənt
character|名詞|角色；性格|Who is your favorite character in the book?|書中你最喜歡哪個角色？|ˋkærɪktɚ
bed|名詞|床|I went to bed at eleven.|我十一點上床睡覺。|bɛd
hit|動詞|打、撞|The car hit a tree.|車子撞上一棵樹。|hɪt
establish|動詞|建立|They established the school in 1950.|他們在 1950 年創立了這所學校。|ɪˋstæblɪʃ
indeed|副詞|確實|This is indeed a big problem.|這確實是個大問題。|ɪnˋdid
final|形容詞|最後的|This is your final chance.|這是你最後的機會。|ˋfaɪnəl
economy|名詞|經濟|The economy is getting better.|經濟正在好轉。|ɪˋkɑnəmɪ
fit|動詞|合身；（形容詞）健康的|These shoes don't fit me.|這雙鞋我穿不合腳。|fɪt
guy|名詞|（口語）傢伙、男生|He's a really nice guy.|他是個很好的人。|gaɪ
function|名詞|功能|What is the function of this button?|這個按鈕的功能是什麼？|ˋfʌŋkʃən
yesterday|副詞|昨天|I called you yesterday.|我昨天打了電話給你。|ˋjɛstɚde
image|名詞|圖像；形象|The image on the screen is not clear.|螢幕上的影像不清楚。|ˋɪmɪdʒ
size|名詞|尺寸、大小|What size do you wear?|你穿什麼尺寸？|saɪz
behavior|名詞|行為|His behavior was very strange.|他的行為很奇怪。|bɪˋhevjɚ
addition|名詞|增加；（in addition）此外|In addition, breakfast is free.|此外，早餐是免費的。|əˋdɪʃən
determine|動詞|決定、查明|Your grades will determine your future.|你的成績會決定你的未來。|dɪˋtɝmɪn
station|名詞|車站|I'll meet you at the station.|我在車站跟你碰面。|ˋsteʃən
population|名詞|人口|The population of the city is growing.|這個城市的人口正在成長。|ˏpɑpjəˋleʃən
fail|動詞|失敗、不及格|I'm afraid I will fail the test.|我怕考試會不及格。|fel
environment|名詞|環境|We must protect the environment.|我們必須保護環境。|ɪnˋvaɪrənmənt
production|名詞|生產|The factory stopped production last week.|工廠上週停止生產。|prəˋdʌkʃən
contract|名詞|合約|Read the contract before you sign it.|簽約前先看合約。|ˋkɑntrækt
player|名詞|選手、玩家|He is the best player on the team.|他是隊上最好的選手。|ˋpleɚ
comment|名詞|評論、意見|Do you have any comments?|你有任何意見嗎？|ˋkɑmɛnt
enter|動詞|進入；輸入|Please enter your password.|請輸入密碼。|ˋɛntɚ
occur|動詞|發生|The accident occurred at midnight.|意外發生在半夜。|əˋkɝ
alone|副詞|獨自|I like to travel alone.|我喜歡獨自旅行。|əˋlon
significant|形容詞|重大的、顯著的|There was a significant change in the plan.|計畫有重大的改變。|sɪgˋnɪfɪkənt
drug|名詞|藥物；毒品|This drug can help with the pain.|這種藥可以緩解疼痛。|drʌg
wall|名詞|牆|She put a picture on the wall.|她在牆上掛了一幅畫。|wɔl
series|名詞|系列、影集|I'm watching a new TV series.|我正在看一部新的影集。|ˋsɪrɪz
direct|形容詞|直接的|Is there a direct flight to Tokyo?|有直飛東京的班機嗎？|dəˋrɛkt
success|名詞|成功|The party was a great success.|派對非常成功。|səkˋsɛs
tomorrow|副詞|明天|See you tomorrow.|明天見。|təˋmɔro
director|名詞|導演；主任|The director made three films last year.|這位導演去年拍了三部電影。|dəˋrɛktɚ
clearly|副詞|清楚地|Please speak slowly and clearly.|請說慢一點、清楚一點。|ˋklɪrlɪ
lack|名詞|缺乏；（動詞）缺乏|I'm tired from a lack of sleep.|我因為睡眠不足而疲倦。|læk
review|動詞|複習、檢視；（名詞）評論|I review new words every night.|我每天晚上複習新單字。|riˋvju
depend|動詞|取決於；依靠|It depends on the weather.|那要看天氣。|dɪˋpɛnd
race|名詞|比賽、賽跑；種族|She won the race.|她贏了賽跑。|res
recognize|動詞|認出|I didn't recognize you with short hair.|你剪短髮，我沒認出你。|ˋrɛkəgˏnaɪz
window|名詞|窗戶|Can I have a window seat?|可以給我靠窗的座位嗎？|ˋwɪndo
purpose|名詞|目的|What is the purpose of your visit?|你來訪的目的是什麼？|ˋpɝpəs
department|名詞|部門|I work in the sales department.|我在業務部工作。|dɪˋpɑrtmənt
gain|動詞|獲得、增加|I don't want to gain weight.|我不想變胖。|gen
tree|名詞|樹|There is a bird in that tree.|那棵樹上有一隻鳥。|tri
college|名詞|大學、學院|My sister is in college.|我姊姊在念大學。|ˋkɑlɪdʒ
argue|動詞|爭吵、爭論|I don't want to argue with you.|我不想和你爭吵。|ˋɑrgju
board|名詞|板子；董事會；（動詞）登機|The teacher wrote it on the board.|老師把它寫在黑板上。|bɔrd
holiday|名詞|假日、假期|Where are you going for the holiday?|你假期要去哪裡？|ˋhɑləˏde
mark|名詞|記號、分數；（動詞）標記|There is a mark on your shirt.|你的襯衫上有個痕跡。|mɑrk
church|名詞|教堂|They go to church every Sunday.|他們每週日上教堂。|tʃɝtʃ
machine|名詞|機器|The coffee machine is broken.|咖啡機壞了。|məˋʃin
achieve|動詞|達成|You can achieve your goals.|你可以達成目標。|əˋtʃiv
item|名詞|物品、項目|How many items did you buy?|你買了幾樣東西？|ˋaɪtəm
prove|動詞|證明|Can you prove it?|你能證明嗎？|pruv
cent|名詞|分（貨幣單位）|This candy costs fifty cents.|這顆糖果五十分錢。|sɛnt
season|名詞|季節|Spring is my favorite season.|春天是我最喜歡的季節。|ˋsizən
floor|名詞|地板；樓層|My office is on the third floor.|我的辦公室在三樓。|flɔr
stuff|名詞|東西|I have a lot of stuff in my bag.|我的包包裡有很多東西。|stʌf
wide|形容詞|寬的|The river is very wide here.|這裡的河很寬。|waɪd
anyone|代名詞|任何人|Does anyone have a pen?|有人有筆嗎？|ˋɛnɪˏwʌn
method|名詞|方法|This is a good method for learning words.|這是學單字的好方法。|ˋmɛθəd
analysis|名詞|分析|The analysis took two weeks.|分析花了兩週。|əˋnæləsɪs
election|名詞|選舉|The election is next month.|選舉在下個月。|ɪˋlɛkʃən
military|形容詞|軍事的|He joined the military at eighteen.|他十八歲加入軍隊。|ˋmɪləˏtɛrɪ
hotel|名詞|飯店|Which hotel are you staying at?|你住哪家飯店？|hoˋtɛl
club|名詞|社團、俱樂部|I joined a book club.|我加入了讀書會。|klʌb
below|介系詞|在…下面|The temperature is below zero.|氣溫在零度以下。|bɪˋlo
movie|名詞|電影|Let's watch a movie tonight.|今晚來看電影吧。|ˋmuvɪ
doctor|名詞|醫生|You should ask your doctor.|你應該問醫生。|ˋdɑktɚ
discussion|名詞|討論|We had a long discussion about money.|我們針對錢的問題討論了很久。|dɪˋskʌʃən
sorry|形容詞|抱歉的；難過的|I'm sorry, I'm late.|對不起，我遲到了。|ˋsɑrɪ
challenge|名詞|挑戰|This job is a real challenge.|這份工作真的很有挑戰。|ˋtʃæləndʒ
nation|名詞|國家|The whole nation watched the game.|全國都在看這場比賽。|ˋneʃən
nearly|副詞|將近、幾乎|I nearly missed the train.|我差點沒趕上火車。|ˋnɪrlɪ
statement|名詞|聲明；陳述|The company made a statement today.|公司今天發表了聲明。|ˋstetmənt
link|名詞|連結；關聯|Please click the link in the email.|請點電子郵件裡的連結。|lɪŋk
despite|介系詞|儘管|We went out despite the rain.|儘管下雨，我們還是出門了。|dɪˋspaɪt
introduce|動詞|介紹|Let me introduce my friend.|讓我介紹我的朋友。|ˏɪntrəˋdus
advantage|名詞|優勢、好處|Speaking two languages is an advantage.|會說兩種語言是一種優勢。|ədˋvæntɪdʒ
ready|形容詞|準備好的|Are you ready to go?|你準備好出發了嗎？|ˋrɛdɪ
marry|動詞|結婚|Will you marry me?|你願意和我結婚嗎？|ˋmærɪ
strike|名詞|罷工；（動詞）打擊|The bus drivers are on strike.|公車司機正在罷工。|straɪk
mile|名詞|英里|I run two miles every morning.|我每天早上跑兩英里。|maɪl
seek|動詞|尋求|You should seek help from a doctor.|你應該尋求醫生的協助。|sik
ability|名詞|能力|She has the ability to learn quickly.|她有快速學習的能力。|əˋbɪlətɪ
unit|名詞|單位；單元|We will study unit five today.|我們今天要讀第五單元。|ˋjunɪt
card|名詞|卡片|Can I pay with a credit card?|我可以用信用卡付款嗎？|kɑrd
hospital|名詞|醫院|My grandmother is in the hospital.|我奶奶住院了。|ˋhɑspɪtəl
quickly|副詞|快速地|He finished his lunch quickly.|他很快就吃完午餐。|ˋkwɪklɪ
interview|名詞|面試、訪談|I have a job interview tomorrow.|我明天有工作面試。|ˋɪntɚˏvju
agreement|名詞|協議、同意|The two sides reached an agreement.|雙方達成了協議。|əˋgrimənt
release|動詞|發行、釋放|The band will release a new song.|這個樂團將發行新歌。|rɪˋlis
tax|名詞|稅|Does this price include tax?|這個價格含稅嗎？|tæks
solution|名詞|解決方法|We found a solution to the problem.|我們找到了解決問題的方法。|səˋluʃən
capital|名詞|首都；資本|Tokyo is the capital of Japan.|東京是日本的首都。|ˋkæpətəl
popular|形容詞|受歡迎的|This song is very popular.|這首歌很受歡迎。|ˋpɑpjəlɚ
specific|形容詞|具體的、特定的|Can you be more specific?|你可以說得更具體一點嗎？|spɪˋsɪfɪk
beautiful|形容詞|美麗的|What a beautiful day!|多麼美好的一天！|ˋbjutəfəl
fear|名詞|恐懼；（動詞）害怕|I have a fear of flying.|我害怕搭飛機。|fɪr
aim|名詞|目標；（動詞）以…為目標|Our aim is to help people.|我們的目標是幫助人們。|em
television|名詞|電視|I don't watch much television.|我不太看電視。|ˋtɛləˏvɪʒən
serious|形容詞|嚴重的；認真的|Are you serious?|你是認真的嗎？|ˋsɪrɪəs
target|名詞|目標|We reached our sales target.|我們達成了銷售目標。|ˋtɑrgɪt
degree|名詞|度；學位|It's thirty degrees today.|今天三十度。|dɪˋgri
pull|動詞|拉|Pull the door, don't push.|門要用拉的，不要推。|pʊl
red|形容詞|紅色的|I like the red one better.|我比較喜歡紅色的那個。|rɛd
husband|名詞|丈夫|Her husband is a lawyer.|她的丈夫是律師。|ˋhʌzbənd
access|名詞|使用權、通道|Do you have access to the internet?|你能上網嗎？|ˋæksɛs
movement|名詞|動作；運動（社會）|The dancer's movements were beautiful.|舞者的動作很優美。|ˋmuvmənt
treat|動詞|對待；治療；請客|They treat me like family.|他們把我當家人對待。|trit
identify|動詞|辨認、找出|Can you identify the problem?|你能找出問題嗎？|aɪˋdɛntəˏfaɪ
loss|名詞|損失、失去|The company reported a big loss.|公司公布了巨額虧損。|lɔs
shall|助動詞|（提議）要不要；將|Shall we go?|我們走吧？|ʃæl
modern|形容詞|現代的|I prefer modern furniture.|我比較喜歡現代風格的家具。|ˋmɑdɚn
pressure|名詞|壓力|I'm under a lot of pressure at work.|我工作壓力很大。|ˋprɛʃɚ
bus|名詞|公車|I take the bus to work.|我搭公車上班。|bʌs
treatment|名詞|治療；對待|The treatment takes six weeks.|治療需要六週。|ˋtritmənt
conference|名詞|會議、研討會|She is at a conference in Seoul.|她在首爾參加研討會。|ˋkɑnfərəns
yourself|代名詞|你自己|Please take care of yourself.|請好好照顧自己。|jʊrˋsɛlf
supply|名詞|供應；（動詞）供應|The water supply was cut off.|供水被切斷了。|səˋplaɪ
village|名詞|村莊|My grandparents live in a small village.|我的祖父母住在小村莊。|ˋvɪlɪdʒ
worth|形容詞|值得的、有…價值|This book is worth reading.|這本書值得一讀。|wɝθ
natural|形容詞|自然的、天然的|It is natural to feel nervous.|覺得緊張是很自然的。|ˋnætʃərəl
express|動詞|表達|He finds it hard to express his feelings.|他覺得很難表達自己的感受。|ɪkˋsprɛs
indicate|動詞|顯示、表示|Studies indicate that sleep helps memory.|研究顯示睡眠有助記憶。|ˋɪndəˏket
attend|動詞|出席、上（學）|I can't attend the meeting today.|我今天不能出席會議。|əˋtɛnd
brother|名詞|兄弟|My brother is two years older than me.|我哥哥比我大兩歲。|ˋbrʌðɚ
investment|名詞|投資|Buying a house is a big investment.|買房子是一大筆投資。|ɪnˋvɛstmənt
score|名詞|分數、比分；（動詞）得分|What was the final score?|最後比分是多少？|skɔr
organize|動詞|組織、整理|I need to organize my desk.|我需要整理我的書桌。|ˋɔrgəˏnaɪz
trip|名詞|旅行|How was your trip?|你的旅行如何？|trɪp
beyond|介系詞|超過、在…之外|The price is beyond my budget.|這個價格超出我的預算。|bɪˋjɑnd
sleep|動詞|睡覺；（名詞）睡眠|I sleep seven hours a night.|我每晚睡七小時。|slip
fish|名詞|魚；（動詞）釣魚|We had fish for dinner.|我們晚餐吃魚。|fɪʃ
promise|動詞|承諾；（名詞）承諾|I promise I won't be late.|我保證不會遲到。|ˋprɑmɪs
potential|名詞|潛力；（形容詞）潛在的|She has the potential to be a great singer.|她有成為優秀歌手的潛力。|pəˋtɛnʃəl
energy|名詞|能量、活力|I don't have any energy today.|我今天一點活力都沒有。|ˋɛnɚdʒɪ
trouble|名詞|麻煩、困難|I had trouble finding your house.|我找你家找得很辛苦。|ˋtrʌbəl
relation|名詞|關係|Relations between the two countries are good.|兩國的關係良好。|rɪˋleʃən
touch|動詞|觸摸|Please do not touch the paintings.|請勿觸摸畫作。|tʌtʃ
file|名詞|檔案|I can't open this file.|我打不開這個檔案。|faɪl
middle|名詞|中間|He stood in the middle of the room.|他站在房間中央。|ˋmɪdəl
bar|名詞|酒吧；條、棒|Let's meet at the hotel bar.|我們在飯店的酒吧見。|bɑr
suffer|動詞|受苦、患有|Many people suffer from back pain.|很多人有背痛的困擾。|ˋsʌfɚ
strategy|名詞|策略|We need a new sales strategy.|我們需要新的銷售策略。|ˋstrætədʒɪ
deep|形容詞|深的|The lake is very deep.|這座湖很深。|dip
except|介系詞|除了…之外|Everyone came except Tom.|除了湯姆，大家都來了。|ɪkˋsɛpt
clean|形容詞|乾淨的；（動詞）打掃|My room is clean now.|我的房間現在很乾淨。|klin
tend|動詞|傾向、往往會|I tend to eat more when I'm stressed.|我壓力大時往往會吃比較多。|tɛnd
advance|名詞|進展；（in advance）事先|Please book in advance.|請事先預訂。|ədˋvæns
fill|動詞|裝滿、填寫|Fill the bottle with water.|把瓶子裝滿水。|fɪl
star|名詞|星星；明星|You can see many stars here at night.|這裡晚上可以看到很多星星。|stɑr
network|名詞|網路；人脈|The network is down again.|網路又斷了。|ˋnɛtˏwɝk
generally|副詞|一般來說|Buses are generally on time here.|這裡的公車一般都很準時。|ˋdʒɛnərəlɪ
operation|名詞|手術；運作|My father had an operation last week.|我爸爸上週動了手術。|ˏɑpəˋreʃən
match|名詞|比賽；（動詞）相配|Did you watch the tennis match?|你有看那場網球比賽嗎？|mætʃ
avoid|動詞|避免|Try to avoid spicy food.|盡量避免吃辣。|əˋvɔɪd
seat|名詞|座位|Is this seat taken?|這個位子有人坐嗎？|sit
throw|動詞|丟|Throw the ball to me.|把球丟給我。|θro
task|名詞|任務、工作|This task will take an hour.|這項工作要花一小時。|tæsk
normal|形容詞|正常的|It is normal to make mistakes.|犯錯是正常的。|ˋnɔrməl
goal|名詞|目標；（球賽）得分|My goal is to read one book a week.|我的目標是每週讀一本書。|gol
associate|動詞|聯想、把…連在一起|I associate summer with the beach.|說到夏天，我就想到海灘。|əˋsoʃɪˏet
blue|形容詞|藍色的|The sky is so blue today.|今天的天空好藍。|blu
positive|形容詞|正面的、積極的|She is always positive about life.|她對生活總是很積極。|ˋpɑzətɪv
option|名詞|選項|We have two options.|我們有兩個選項。|ˋɑpʃən
box|名詞|箱子、盒子|What's in the box?|盒子裡是什麼？|bɑks
huge|形容詞|巨大的|They live in a huge house.|他們住在一間超大的房子。|hjudʒ
message|名詞|訊息|Can I leave a message?|我可以留言嗎？|ˋmɛsɪdʒ
instance|名詞|例子；（for instance）例如|Try something new, for instance, dancing.|試試新的事物，例如跳舞。|ˋɪnstəns
style|名詞|風格、款式|I like your style.|我喜歡你的風格。|staɪl
refer|動詞|提到；參考|Please refer to page five.|請參考第五頁。|rɪˋfɝ
cold|形容詞|冷的；（名詞）感冒|It's really cold today.|今天真的很冷。|kold
push|動詞|推；按|Push the door hard.|用力推門。|pʊʃ
quarter|名詞|一刻鐘；四分之一；季度|It's a quarter past nine.|現在九點十五分。|ˋkwɔrtɚ
assume|動詞|假設、以為|I assume you know each other.|我想你們彼此認識吧。|əˋsum
baby|名詞|嬰兒|The baby is sleeping.|寶寶在睡覺。|ˋbebɪ
successful|形容詞|成功的|He is a successful businessman.|他是個成功的商人。|səkˋsɛsfəl
sing|動詞|唱歌|She likes to sing in the shower.|她喜歡洗澡時唱歌。|sɪŋ
doubt|名詞|懷疑；（動詞）懷疑|I have no doubt about it.|我對此毫不懷疑。|daʊt
competition|名詞|比賽、競爭|She won a singing competition.|她贏得了歌唱比賽。|ˏkɑmpəˋtɪʃən
theory|名詞|理論|It works in theory.|理論上行得通。|ˋθɪərɪ
propose|動詞|提議；求婚|I propose that we take a break.|我提議休息一下。|prəˋpoz
reference|名詞|參考；推薦信|Keep this list for future reference.|留著這份清單，以後可以參考。|ˋrɛfərəns
argument|名詞|爭吵；論點|We had an argument last night.|我們昨晚吵了一架。|ˋɑrgjəmənt
adult|名詞|成人|Two adults and one child, please.|兩張全票，一張兒童票。|əˋdʌlt
fly|動詞|飛、搭飛機|We will fly to Osaka tomorrow.|我們明天要飛去大阪。|flaɪ
document|名詞|文件|Please print this document.|請把這份文件印出來。|ˋdɑkjəmənt
pattern|名詞|圖案；模式|I like the pattern on your dress.|我喜歡你洋裝上的圖案。|ˋpætɚn
application|名詞|申請；應用程式|I sent my application last week.|我上週寄出了申請。|ˏæpləˋkeʃən
hot|形容詞|熱的；辣的|Be careful, the tea is hot.|小心，茶很燙。|hɑt
obviously|副詞|顯然|He is obviously tired.|他顯然累了。|ˋɑbvɪəslɪ
unclear|形容詞|不清楚的|The instructions are unclear.|說明不清楚。|ʌnˋklɪr
bill|名詞|帳單|Can we have the bill, please?|麻煩幫我們結帳。|bɪl
search|動詞|搜尋；（名詞）搜尋|I searched everywhere for my wallet.|我到處找我的錢包。|sɝtʃ
separate|形容詞|分開的；（動詞）分開|We sleep in separate rooms.|我們睡在不同的房間。|ˋsɛpərɪt
central|形容詞|中心的、中央的|The hotel is in central London.|飯店在倫敦市中心。|ˋsɛntrəl
career|名詞|職業生涯|She wants a career in medicine.|她想從事醫療工作。|kəˋrɪr
anyway|副詞|無論如何、反正|It was raining, but we went anyway.|雖然下雨，我們還是去了。|ˋɛnɪˏwe
speech|名詞|演講|He gave a short speech.|他發表了簡短的演講。|spitʃ
dog|名詞|狗|My dog loves long walks.|我的狗喜歡散步走很久。|dɔg
officer|名詞|官員、警官|The police officer helped us.|那位警官幫了我們。|ˋɔfəsɚ
throughout|介系詞|遍及、從頭到尾|The store is open throughout the year.|這家店全年營業。|θruˋaʊt
oil|名詞|油|Heat some oil in the pan.|在鍋裡熱一些油。|ɔɪl
dress|名詞|洋裝；（動詞）穿衣|She bought a dress for the wedding.|她為了婚禮買了一件洋裝。|drɛs
profit|名詞|利潤|The shop made a small profit.|這家店賺了一點利潤。|ˋprɑfɪt
guess|動詞|猜|Guess what I bought today.|猜猜我今天買了什麼。|gɛs
fun|形容詞|有趣的；（名詞）樂趣|The party was really fun.|派對真的很好玩。|fʌn
protect|動詞|保護|Wear a hat to protect your skin.|戴帽子保護皮膚。|prəˋtɛkt
resource|名詞|資源|Water is an important resource.|水是重要的資源。|ˋrisɔrs
science|名詞|科學|My son is good at science.|我兒子的科學很好。|ˋsaɪəns
disease|名詞|疾病|Doctors are studying the disease.|醫生正在研究這種疾病。|dɪˋziz
balance|名詞|平衡；餘額|I want a better work and life balance.|我想要工作和生活更平衡。|ˋbæləns
damage|名詞|損害；（動詞）損壞|The storm caused a lot of damage.|暴風雨造成很大的損害。|ˋdæmɪdʒ
basis|名詞|基礎；（on a daily basis）每天|I use this app on a daily basis.|我每天都用這個應用程式。|ˋbesɪs
author|名詞|作者|Who is the author of this book?|這本書的作者是誰？|ˋɔθɚ
basic|形容詞|基本的|I only know a few basic words.|我只會幾個基本的單字。|ˋbesɪk
encourage|動詞|鼓勵|My parents encourage me to try new things.|我爸媽鼓勵我嘗試新事物。|ɪnˋkɝɪdʒ
hair|名詞|頭髮|I need to wash my hair.|我需要洗頭。|hɛr
male|形容詞|男性的、雄性的|Is your cat male or female?|你的貓是公的還是母的？|mel
operate|動詞|操作；營運；動手術|Do you know how to operate this machine?|你知道怎麼操作這台機器嗎？|ˋɑpəˏret
reflect|動詞|反映；反射|The price reflects the quality.|價格反映了品質。|rɪˋflɛkt
exercise|動詞|運動；（名詞）練習|I try to exercise every day.|我盡量每天運動。|ˋɛksɚˏsaɪz
useful|形容詞|有用的|This app is very useful.|這個應用程式很實用。|ˋjusfəl
restaurant|名詞|餐廳|That restaurant is always full.|那家餐廳總是客滿。|ˋrɛstərənt
income|名詞|收入|His income is higher this year.|他今年的收入比較高。|ˋɪnˏkʌm
property|名詞|財產、房地產|This is private property.|這裡是私人土地。|ˋprɑpɚtɪ
previous|形容詞|之前的|Do you have any previous experience?|你之前有相關經驗嗎？|ˋprivɪəs
dark|形容詞|黑暗的；深色的|It gets dark early in winter.|冬天天黑得早。|dɑrk
imagine|動詞|想像|Imagine living on an island.|想像住在一座島上。|ɪˋmædʒɪn
okay|形容詞|可以的、沒事的|Is everything okay?|一切都還好嗎？|oˋke
earn|動詞|賺取|How much does she earn?|她賺多少錢？|ɝn
daughter|名詞|女兒|Our daughter starts school this year.|我們女兒今年開始上學。|ˋdɔtɚ
post|動詞|張貼、發文；（名詞）貼文|I will post the photos tonight.|我今晚會貼照片。|post
newspaper|名詞|報紙|My father reads the newspaper every day.|我爸爸每天看報紙。|ˋnuzˏpepɚ
define|動詞|定義|How do you define success?|你如何定義成功？|dɪˋfaɪn
conclusion|名詞|結論|What is your conclusion?|你的結論是什麼？|kənˋkluʒən
clock|名詞|時鐘|The clock on the wall is slow.|牆上的時鐘慢了。|klɑk
everybody|代名詞|每個人|Everybody loves her cooking.|大家都愛吃她煮的菜。|ˋɛvrɪˏbɑdɪ
weekend|名詞|週末|Have a nice weekend!|週末愉快！|ˋwikˏɛnd
perform|動詞|表演；執行|The band will perform tonight.|樂團今晚會表演。|pɚˋfɔrm
professional|形容詞|專業的|You need professional advice.|你需要專業的建議。|prəˋfɛʃənəl
mine|代名詞|我的（東西）|This umbrella is mine.|這把傘是我的。|maɪn
debate|名詞|辯論、爭論|There was a debate about the new law.|大家針對新法律展開辯論。|dɪˋbet
memory|名詞|記憶、回憶|I have a bad memory for names.|我記不太住名字。|ˋmɛmərɪ
green|形容詞|綠色的|I'd like some green tea.|我想要一些綠茶。|grin
song|名詞|歌|What's the name of this song?|這首歌叫什麼名字？|sɔŋ
object|名詞|物體；（動詞）反對|What is that strange object?|那個奇怪的東西是什麼？|ˋɑbdʒɪkt
maintain|動詞|維持；保養|It is hard to maintain a healthy weight.|維持健康的體重很難。|menˋten
credit|名詞|功勞；信用|She took the credit for my work.|她搶了我的功勞。|ˋkrɛdɪt
ring|名詞|戒指；（動詞）響|He gave her a gold ring.|他送她一枚金戒指。|rɪŋ
discover|動詞|發現|We discovered a great little coffee shop.|我們發現一家很棒的小咖啡館。|dɪˋskʌvɚ
dead|形容詞|死的；沒電的|My phone battery is dead.|我的手機沒電了。|dɛd
afternoon|名詞|下午|I have a class this afternoon.|我今天下午有課。|ˏæftɚˋnun
prefer|動詞|比較喜歡|I prefer tea to coffee.|比起咖啡，我更喜歡茶。|prɪˋfɝ
extend|動詞|延長|Can I extend my stay?|我可以延長住宿嗎？|ɪkˋstɛnd
possibility|名詞|可能性|There is a possibility of rain.|有可能會下雨。|ˏpɑsəˋbɪlətɪ
direction|名詞|方向|Are we going in the right direction?|我們走的方向對嗎？|dəˋrɛkʃən
facility|名詞|設施|This sports facility is open to everyone.|這個運動設施開放給所有人。|fəˋsɪlətɪ
variety|名詞|多樣、種類|The shop sells a variety of cheeses.|這家店賣各式各樣的起司。|vəˋraɪətɪ
daily|形容詞|每天的|Walking is part of my daily life.|走路是我日常生活的一部分。|ˋdelɪ
clothes|名詞|衣服|I need to wash my clothes.|我需要洗衣服。|kloz
screen|名詞|螢幕|My phone screen is broken.|我的手機螢幕破了。|skrin
track|名詞|軌道、足跡；（動詞）追蹤|You can track your order online.|你可以在網路上追蹤訂單。|træk
dance|動詞|跳舞；（名詞）舞蹈|Do you want to dance?|你想跳舞嗎？|dæns
completely|副詞|完全地|I completely forgot about it.|我完全忘了這件事。|kəmˋplitlɪ
female|形容詞|女性的、雌性的|The team has five female players.|這支隊伍有五位女選手。|ˋfimel
responsibility|名詞|責任|It's my responsibility to lock the door.|鎖門是我的責任。|rɪˏspɑnsəˋbɪlətɪ
original|形容詞|原本的；原創的|This is the original version.|這是原始版本。|əˋrɪdʒənəl
sister|名詞|姊妹|My sister lives in Canada.|我姊姊住在加拿大。|ˋsɪstɚ
rock|名詞|岩石；搖滾樂|We sat on a big rock by the river.|我們坐在河邊的大石頭上。|rɑk
dream|名詞|夢、夢想|I had a strange dream last night.|我昨晚做了一個奇怪的夢。|drim
nor|連接詞|也不|He can neither read nor write.|他既不會讀也不會寫。|nɔr
university|名詞|大學|Which university did you go to?|你讀哪一所大學？|ˏjunəˋvɝsətɪ
easily|副詞|容易地|You can easily find it on the map.|你可以在地圖上輕易找到它。|ˋizəlɪ
agency|名詞|代辦處、機構|I booked it through a travel agency.|我透過旅行社預訂的。|ˋedʒənsɪ
dollar|名詞|元、美元|It only costs one dollar.|只要一美元。|ˋdɑlɚ
garden|名詞|花園|She grows roses in her garden.|她在花園裡種玫瑰。|ˋgɑrdən
fix|動詞|修理；固定|Can you fix my bike?|你可以修我的腳踏車嗎？|fɪks
ahead|副詞|在前面、提前|The road ahead is closed.|前面的路封閉了。|əˋhɛd
cross|動詞|穿越；（名詞）十字|Be careful when you cross the street.|過馬路要小心。|krɔs
yeah|感嘆詞|（口語）對、好|Yeah, that sounds good.|好啊，聽起來不錯。|jæ
candidate|名詞|候選人、應徵者|She is the best candidate for the job.|她是這份工作的最佳人選。|ˋkændəˏdet
weight|名詞|重量、體重|I lost some weight this summer.|我今年夏天瘦了一些。|wet
legal|形容詞|合法的、法律的|Is it legal to park here?|在這裡停車合法嗎？|ˋligəl
proposal|名詞|提案|The boss liked my proposal.|主管喜歡我的提案。|prəˋpozəl
version|名詞|版本|You need the latest version of the app.|你需要最新版的應用程式。|ˋvɝʒən
conversation|名詞|對話、談話|We had a nice conversation.|我們聊得很愉快。|ˏkɑnvɚˋseʃən
somebody|代名詞|某人|Somebody took my umbrella.|有人拿走了我的傘。|ˋsʌmˏbɑdɪ
pound|名詞|磅；英鎊|I need a pound of beef.|我需要一磅牛肉。|paʊnd
magazine|名詞|雜誌|I read a magazine on the plane.|我在飛機上看雜誌。|ˏmægəˋzin
shape|名詞|形狀|What shape is the table?|那張桌子是什麼形狀？|ʃep
sea|名詞|海|We swam in the sea.|我們在海裡游泳。|si
immediately|副詞|立刻|Please call me immediately.|請立刻打電話給我。|ɪˋmidɪɪtlɪ
welcome|形容詞|受歡迎的；（動詞）歡迎|You are always welcome here.|這裡隨時歡迎你。|ˋwɛlkəm
smile|動詞|微笑；（名詞）微笑|She smiled at me.|她對我微笑。|smaɪl
communication|名詞|溝通|Good communication is important at work.|良好的溝通在工作上很重要。|kəˏmjunəˋkeʃən
agent|名詞|代理人、專員|Our travel agent found a cheaper flight.|我們的旅行專員找到更便宜的班機。|ˋedʒənt
traditional|形容詞|傳統的|We ate a traditional breakfast.|我們吃了傳統早餐。|trəˋdɪʃənəl
replace|動詞|取代、更換|I need to replace the battery.|我需要更換電池。|rɪˋples
judge|動詞|判斷；（名詞）法官|Don't judge a book by its cover.|不要以貌取人。|dʒʌdʒ
herself|代名詞|她自己|She taught herself to play the guitar.|她自學彈吉他。|hɚˋsɛlf
suddenly|副詞|突然|Suddenly, the lights went out.|突然間，燈熄了。|ˋsʌdənlɪ
generation|名詞|世代|My generation grew up with the internet.|我這一代是跟著網路長大的。|ˏdʒɛnəˋreʃən
estimate|動詞|估計；（名詞）估計|I estimate it will take two hours.|我估計要兩小時。|ˋɛstəˏmet
favorite|形容詞|最喜歡的|Blue is my favorite color.|藍色是我最喜歡的顏色。|ˋfevərɪt
difficulty|名詞|困難|I had difficulty sleeping.|我睡不太著。|ˋdɪfɪkəltɪ
purchase|動詞|購買；（名詞）購買|You can purchase tickets online.|你可以在網路上購票。|ˋpɝtʃəs
shoot|動詞|射擊；拍攝|They will shoot the film in Taipei.|他們會在台北拍攝這部電影。|ʃut
announce|動詞|宣布|They will announce the winner tomorrow.|他們明天會宣布得獎者。|əˋnaʊns
unless|連接詞|除非|I won't go unless you come with me.|除非你陪我，不然我不去。|ənˋlɛs
independent|形容詞|獨立的|She is a very independent child.|她是個很獨立的孩子。|ˏɪndɪˋpɛndənt
recommend|動詞|推薦|What do you recommend?|你推薦什麼？|ˏrɛkəˋmɛnd
survey|名詞|調查、問卷|Please take a minute to fill out this survey.|請花一分鐘填寫這份問卷。|ˋsɝve
majority|名詞|大多數|The majority of people agreed.|大多數人都同意。|məˋdʒɔrətɪ
stick|動詞|堅持（stick to）；黏；（名詞）棍子|Stick to your plan.|堅持你的計畫。|stɪk
request|名詞|請求；（動詞）請求|I have one small request.|我有個小小的請求。|rɪˋkwɛst
rich|形容詞|富有的；豐富的|If I were rich, I would travel more.|如果我很有錢，我會多去旅行。|rɪtʃ
wind|名詞|風|The wind is very strong today.|今天風很大。|wɪnd
none|代名詞|一個也沒有|None of my friends like fishing.|我的朋友沒有一個喜歡釣魚。|nʌn
exchange|動詞|交換；兌換|Can I exchange this for a bigger size?|我可以換大一號嗎？|ɪksˋtʃendʒ
budget|名詞|預算|What is your budget for the trip?|你這趟旅行的預算是多少？|ˋbʌdʒɪt
famous|形容詞|有名的|This street is famous for its food.|這條街以美食聞名。|ˋfeməs
blood|名詞|血|I had a blood test this morning.|我今天早上抽了血。|blʌd
appropriate|形容詞|適當的|Jeans are not appropriate for the wedding.|穿牛仔褲去婚禮不適當。|əˋproprɪɪt
block|名詞|街區；（動詞）堵住|The bank is two blocks away.|銀行在兩個街區外。|blɑk
warm|形容詞|溫暖的|This coat is very warm.|這件外套很暖和。|wɔrm
count|動詞|數；算數|Count to ten before you answer.|回答之前先數到十。|kaʊnt
scene|名詞|場景、現場|The last scene of the movie was sad.|電影的最後一幕很悲傷。|sin
writer|名詞|作家|He is a famous writer.|他是有名的作家。|ˋraɪtɚ
content|名詞|內容|The content of the course is useful.|課程內容很實用。|ˋkɑntɛnt
prevent|動詞|預防、阻止|Washing your hands can prevent illness.|洗手可以預防疾病。|prɪˋvɛnt
safe|形容詞|安全的|Is it safe to walk here at night?|晚上走這裡安全嗎？|sef
invite|動詞|邀請|How many people did you invite?|你邀請了多少人？|ɪnˋvaɪt
mix|動詞|混合|Mix the eggs and the sugar.|把蛋和糖混合。|mɪks
element|名詞|要素|Trust is a key element of friendship.|信任是友誼的關鍵要素。|ˋɛləmənt
effective|形容詞|有效的|This is an effective way to learn.|這是有效的學習方法。|ɪˋfɛktɪv
correct|形容詞|正確的；（動詞）改正|Is this answer correct?|這個答案正確嗎？|kəˋrɛkt
medical|形容詞|醫療的|He needs medical help.|他需要醫療協助。|ˋmɛdɪkəl
admit|動詞|承認|I admit that I was wrong.|我承認我錯了。|ədˋmɪt
beat|動詞|打敗；打|They beat us in the final game.|他們在決賽中打敗了我們。|bit
telephone|名詞|電話|The telephone rang twice.|電話響了兩聲。|ˋtɛləˏfon
copy|名詞|副本；（動詞）複製|Can you make a copy of this?|你可以把這個影印一份嗎？|ˋkɑpɪ
committee|名詞|委員會|The committee meets once a month.|委員會每個月開一次會。|kəˋmɪtɪ
aware|形容詞|意識到的|Are you aware of the risks?|你知道有哪些風險嗎？|əˋwɛr
advice|名詞|建議|Can I give you some advice?|我可以給你一些建議嗎？|ədˋvaɪs
handle|動詞|處理；（名詞）把手|I can handle it myself.|我可以自己處理。|ˋhændəl
glass|名詞|玻璃；玻璃杯|Would you like a glass of wine?|你想來杯葡萄酒嗎？|glæs
trial|名詞|試用；審判|There is a free trial for one month.|有一個月的免費試用。|ˋtraɪəl
stress|名詞|壓力|Music helps me deal with stress.|音樂幫助我面對壓力。|strɛs
radio|名詞|收音機、廣播|I listen to the radio in the car.|我在車上聽廣播。|ˋredɪˏo
administration|名詞|行政、管理|She works in school administration.|她從事學校行政工作。|ədˏmɪnəˋstreʃən
complex|形容詞|複雜的|The rules are very complex.|規則非常複雜。|kəmˋplɛks
text|名詞|文字；簡訊|Send me a text when you arrive.|到了傳個簡訊給我。|tɛkst
context|名詞|上下文、背景|You can guess the word from the context.|你可以從上下文猜出這個字。|ˋkɑntɛkst
ride|動詞|騎、搭乘|Can you ride a bike?|你會騎腳踏車嗎？|raɪd
directly|副詞|直接地|You can ask him directly.|你可以直接問他。|dəˋrɛktlɪ
heavy|形容詞|重的；大量的|This box is too heavy for me.|這個箱子對我來說太重了。|ˋhɛvɪ
remove|動詞|移除、脫掉|Please remove your shoes.|請脫鞋。|rɪˋmuv
conduct|動詞|進行|They conducted a survey last month.|他們上個月進行了一項調查。|kənˋdʌkt
equipment|名詞|設備|The gym has new equipment.|健身房有新設備。|ɪˋkwɪpmənt
otherwise|副詞|否則|Hurry, otherwise we'll be late.|快點，否則我們會遲到。|ˋʌðɚˏwaɪz
title|名詞|標題；職稱|What is the title of the book?|這本書的書名是什麼？|ˋtaɪtəl
extra|形容詞|額外的|Is there an extra charge?|有額外的費用嗎？|ˋɛkstrə
executive|名詞|主管、高階管理者|She is an executive at a big company.|她是大公司的主管。|ɪgˋzɛkjətɪv
chair|名詞|椅子|This chair is not comfortable.|這張椅子不舒服。|tʃɛr
expensive|形容詞|貴的|This watch is too expensive.|這支手錶太貴了。|ɪkˋspɛnsɪv
sample|名詞|樣品|Can I have a free sample?|可以給我一份免費樣品嗎？|ˋsæmpəl
sex|名詞|性別；性|We don't know the sex of the baby yet.|我們還不知道寶寶的性別。|sɛks
deliver|動詞|遞送|Can you deliver it to my house?|你們可以送到我家嗎？|dɪˋlɪvɚ
video|名詞|影片|I watched a funny video.|我看了一部好笑的影片。|ˋvɪdɪo
connection|名詞|連線；關聯|The internet connection is slow.|網路連線很慢。|kəˋnɛkʃən
primary|形容詞|主要的；初級的|My primary goal is to stay healthy.|我的主要目標是保持健康。|ˋpraɪˏmɛrɪ
weather|名詞|天氣|How is the weather today?|今天天氣如何？|ˋwɛðɚ
collect|動詞|收集；領取|He collects old stamps.|他收集舊郵票。|kəˋlɛkt
inform|動詞|通知|Please inform me of any changes.|有任何變動請通知我。|ɪnˋfɔrm
principle|名詞|原則|Honesty is an important principle for me.|誠實是我很重要的原則。|ˋprɪnsəpəl
straight|副詞|直直地；（形容詞）直的|Go straight and turn right.|直走，然後右轉。|stret
appeal|動詞|吸引；呼籲|This idea doesn't appeal to me.|這個想法不吸引我。|əˋpil
highly|副詞|非常、高度地|I highly recommend this book.|我非常推薦這本書。|ˋhaɪlɪ
trust|動詞|信任；（名詞）信任|You can trust me.|你可以信任我。|trʌst
wonderful|形容詞|很棒的|We had a wonderful evening.|我們度過了美好的夜晚。|ˋwʌndɚfəl
flat|形容詞|（輪胎）沒氣的；平的|I have a flat tire.|我的輪胎沒氣了。|flæt
absolutely|副詞|絕對地、完全地|You are absolutely right.|你說得完全正確。|ˏæbsəˋlutlɪ
flow|動詞|流動；（名詞）流動|The river flows into the sea.|這條河流入大海。|flo
fair|形容詞|公平的|That's not fair!|這不公平！|fɛr
additional|形容詞|額外的|There is no additional cost.|沒有額外費用。|əˋdɪʃənəl
responsible|形容詞|負責任的|Who is responsible for this?|這件事由誰負責？|rɪˋspɑnsəbəl
farm|名詞|農場|My uncle has a small farm.|我叔叔有一座小農場。|fɑrm
collection|名詞|收藏|He has a large collection of records.|他收藏了很多唱片。|kəˋlɛkʃən
hang|動詞|掛；（hang out）閒晃|You can hang your coat here.|你可以把外套掛在這裡。|hæŋ
negative|形容詞|負面的|Don't be so negative.|別這麼負面。|ˋnɛgətɪv
band|名詞|樂團；帶子|What is your favorite band?|你最喜歡哪個樂團？|bænd
relative|名詞|親戚；（形容詞）相對的|I visited a relative last weekend.|我上週末去拜訪一位親戚。|ˋrɛlətɪv
tour|名詞|旅遊、導覽|We took a tour of the city.|我們參加了城市導覽。|tʊr
alternative|名詞|替代方案|Is there an alternative to this plan?|這個計畫有替代方案嗎？|ɔlˋtɝnətɪv
software|名詞|軟體|I need to update the software.|我需要更新軟體。|ˋsɔftˏwɛr
pair|名詞|一雙、一對|I bought a pair of gloves.|我買了一雙手套。|pɛr
ship|名詞|船；（動詞）運送|The ship leaves at noon.|船中午出發。|ʃɪp
attitude|名詞|態度|I like your positive attitude.|我喜歡你積極的態度。|ˋætəˏtud
cheap|形容詞|便宜的|We found a cheap hotel.|我們找到一家便宜的飯店。|tʃip
double|形容詞|雙倍的、雙人的|I'd like a double room, please.|我要一間雙人房。|ˋdʌbəl
leg|名詞|腿|He hurt his leg playing football.|他踢足球時傷了腿。|lɛg
observe|動詞|觀察；遵守|We observe the stars at night.|我們晚上觀察星星。|əbˋzɝv
sentence|名詞|句子|Please read this sentence aloud.|請大聲念這個句子。|ˋsɛntəns
print|動詞|列印|Can I print this here?|我可以在這裡列印嗎？|prɪnt
progress|名詞|進步、進展|You are making good progress.|你進步很多。|ˋprɑgrɛs
truth|名詞|真相|Please tell me the truth.|請告訴我真相。|truθ
nobody|代名詞|沒有人|Nobody answered the door.|沒有人來應門。|ˋnoˏbɑdɪ
examine|動詞|檢查、檢驗|The doctor examined my throat.|醫生檢查了我的喉嚨。|ɪgˋzæmɪn
lay|動詞|放置、鋪設|Please lay the baby on the bed.|請把寶寶放在床上。|le
speed|名詞|速度|What is the top speed of this car?|這台車最快能跑多快？|spid
politics|名詞|政治|We never talk about politics at dinner.|我們吃晚餐時從不談政治。|ˋpɑləˏtɪks
reply|動詞|回覆；（名詞）回覆|Please reply by Friday.|請在星期五前回覆。|rɪˋplaɪ
display|動詞|展示；（名詞）展示|The shop displays shoes in the window.|這家店在櫥窗展示鞋子。|dɪˋsple
transfer|動詞|轉帳；轉乘；調動|I need to transfer some money.|我需要轉一些錢。|trænsˋfɝ
perfect|形容詞|完美的|The weather is perfect for a walk.|這種天氣最適合散步。|ˋpɝfɪkt
slightly|副詞|稍微|This one is slightly cheaper.|這個稍微便宜一點。|ˋslaɪtlɪ
overall|形容詞|整體的；（副詞）整體來說|My overall impression was good.|我的整體印象很好。|ˋovɚˏɔl
intend|動詞|打算|I intend to finish this today.|我打算今天完成這個。|ɪnˋtɛnd
user|名詞|使用者|Each user needs a password.|每位使用者都需要密碼。|ˋjuzɚ
respond|動詞|回應|He didn't respond to my message.|他沒有回應我的訊息。|rɪˋspɑnd
dinner|名詞|晚餐|What's for dinner?|晚餐吃什麼？|ˋdɪnɚ
slow|形容詞|慢的|The service was very slow.|服務非常慢。|slo
regular|形容詞|規律的；一般的|Regular exercise keeps you healthy.|規律運動讓你保持健康。|ˋrɛgjəlɚ
physical|形容詞|身體的、實體的|Physical health is important.|身體健康很重要。|ˋfɪzɪkəl
apart|副詞|分開|They live far apart.|他們住得很遠。|əˋpɑrt
suit|名詞|西裝；（動詞）適合|He wore a dark suit.|他穿了一套深色西裝。|sut
federal|形容詞|聯邦的|He works for the federal government.|他在聯邦政府工作。|ˋfɛdərəl
reveal|動詞|透露、揭露|She wouldn't reveal her age.|她不願透露年齡。|rɪˋvil
percentage|名詞|百分比|What percentage of students passed?|有多少比例的學生及格？|pɚˋsɛntɪdʒ
peace|名詞|和平；平靜|I just want some peace and quiet.|我只想要安靜一下。|pis
status|名詞|狀態；地位|You can check the status of your order.|你可以查詢訂單的狀態。|ˋstetəs
crime|名詞|犯罪|There is very little crime here.|這裡的犯罪非常少。|kraɪm
decline|動詞|下降；婉拒|Sales began to decline last year.|銷售從去年開始下降。|dɪˋklaɪn
decade|名詞|十年|We have been friends for a decade.|我們當朋友十年了。|ˋdɛked
launch|動詞|推出、發射|They will launch a new phone in May.|他們五月會推出新手機。|lɔntʃ
warn|動詞|警告|I warn you, the soup is hot.|我先提醒你，湯很燙。|wɔrn
consumer|名詞|消費者|Consumers want lower prices.|消費者想要更低的價格。|kənˋsumɚ
favor|名詞|幫忙、恩惠|Can you do me a favor?|你可以幫我一個忙嗎？|ˋfevɚ
dry|形容詞|乾的；（動詞）弄乾|My skin is very dry in winter.|我的皮膚冬天很乾。|draɪ
partner|名詞|夥伴；伴侶|She is my business partner.|她是我的事業夥伴。|ˋpɑrtnɚ
institution|名詞|機構|The bank is a respected institution.|這家銀行是受人敬重的機構。|ˏɪnstɪˋtuʃən
spot|名詞|地點；斑點|This is a great spot for lunch.|這裡是吃午餐的好地點。|spɑt
horse|名詞|馬|Have you ever ridden a horse?|你騎過馬嗎？|hɔrs
eventually|副詞|最後、終究|We eventually found a parking space.|我們最後找到了停車位。|ɪˋvɛntʃuəlɪ
heat|名詞|熱；（動詞）加熱|I can't sleep in this heat.|這麼熱，我睡不著。|hit
excite|動詞|使興奮|New ideas always excite me.|新點子總是讓我興奮。|ɪkˋsaɪt
reader|名詞|讀者|My daughter is a fast reader.|我女兒看書很快。|ˋridɚ
importance|名詞|重要性|I understand the importance of sleep.|我了解睡眠的重要性。|ɪmˋpɔrtəns
distance|名詞|距離|The distance is only two miles.|距離只有兩英里。|ˋdɪstəns
guide|名詞|導遊；指南；（動詞）引導|Our guide spoke perfect English.|我們的導遊英文說得很好。|gaɪd
grant|名詞|補助金；（動詞）准許|She got a grant to study abroad.|她拿到出國讀書的補助金。|grænt
taxi|名詞|計程車|Let's take a taxi.|我們搭計程車吧。|ˋtæksɪ
feed|動詞|餵|Did you feed the cat?|你餵貓了嗎？|fid
pain|名詞|疼痛|I have a pain in my back.|我的背很痛。|pen
sector|名詞|產業部門、領域|He works in the public sector.|他在公部門工作。|ˋsɛktɚ
mistake|名詞|錯誤|Sorry, that was my mistake.|抱歉，那是我的錯。|mɪˋstek
ensure|動詞|確保|Please ensure that the door is locked.|請確保門有鎖好。|ɪnˋʃʊr
satisfy|動詞|使滿意|It is hard to satisfy everyone.|很難讓每個人都滿意。|ˋsætɪsˏfaɪ
chief|形容詞|主要的；（名詞）首長|What is the chief reason for the delay?|延誤的主要原因是什麼？|tʃif
cool|形容詞|涼爽的；酷的|The evenings are cool here.|這裡的晚上很涼爽。|kul
expert|名詞|專家|She is an expert on wine.|她是葡萄酒專家。|ˋɛkspɚt
wave|名詞|波浪；（動詞）揮手|The waves are very big today.|今天的浪很大。|wev
south|名詞|南方|We drove south for two hours.|我們往南開了兩小時。|saʊθ
labor|名詞|勞動、勞力|The price includes parts and labor.|價格包含零件和工錢。|ˋlebɚ
surface|名詞|表面|The surface of the table is smooth.|桌子的表面很光滑。|ˋsɝfɪs
library|名詞|圖書館|I study at the library on Sundays.|我星期天在圖書館讀書。|ˋlaɪˏbrɛrɪ
excellent|形容詞|極好的|Your English is excellent.|你的英文非常好。|ˋɛksələnt
edge|名詞|邊緣|Don't stand near the edge.|不要站在邊緣附近。|ɛdʒ
camp|動詞|露營；（名詞）營地|We camp by the lake every summer.|我們每年夏天都在湖邊露營。|kæmp
audience|名詞|觀眾、聽眾|The audience loved the show.|觀眾很喜歡這場表演。|ˋɔdɪəns
lift|動詞|抬起；（名詞）電梯（英式）|Can you help me lift this table?|可以幫我抬這張桌子嗎？|lɪft
procedure|名詞|程序|What is the procedure for getting a visa?|辦簽證的程序是什麼？|prəˋsidʒɚ
email|名詞|電子郵件|I'll send you an email.|我會寄電子郵件給你。|ɪˋmel
global|形容詞|全球的|Climate change is a global problem.|氣候變遷是全球性的問題。|ˋglobəl
struggle|動詞|掙扎、努力應付|I struggle to get up early.|早起對我來說很困難。|ˋstrʌgəl
advertise|動詞|打廣告|They advertise on television.|他們在電視上打廣告。|ˋædvɚˏtaɪz
select|動詞|挑選|Please select a language.|請選擇語言。|səˋlɛkt
surround|動詞|圍繞|Mountains surround the town.|群山圍繞著這個小鎮。|səˋraʊnd
extent|名詞|程度|I agree with you to some extent.|我在某種程度上同意你。|ɪkˋstɛnt
river|名詞|河|We had a picnic by the river.|我們在河邊野餐。|ˋrɪvɚ
annual|形容詞|每年的|The annual meeting is in March.|年度會議在三月。|ˋænjuəl
fully|副詞|完全地|The hotel is fully booked.|飯店全都訂滿了。|ˋfʊlɪ
contrast|名詞|對比|There is a big contrast between them.|他們之間有很大的對比。|ˋkɑntræst
roll|動詞|滾動；（名詞）一捲|The ball rolled under the car.|球滾到車子底下。|rol
reality|名詞|現實|In reality, it is not that easy.|現實中沒有那麼容易。|rɪˋælətɪ
photograph|名詞|照片|This is an old photograph of my family.|這是我家人的舊照片。|ˋfotəˏgræf
artist|名詞|藝術家|The artist lives near the sea.|這位藝術家住在海邊。|ˋɑrtɪst
conflict|名詞|衝突|I try to avoid conflict at work.|我在工作上盡量避免衝突。|ˋkɑnflɪkt
entire|形容詞|整個的|I spent the entire day in bed.|我整天都躺在床上。|ɪnˋtaɪr
presence|名詞|出席、存在|Your presence means a lot to me.|你能出席對我意義重大。|ˋprɛzəns
crowd|名詞|人群|I lost my son in the crowd.|我在人群中和兒子走散了。|kraʊd
corner|名詞|角落、轉角|There is a bakery on the corner.|轉角有一家麵包店。|ˋkɔrnɚ
gas|名詞|汽油；瓦斯|We need to stop for gas.|我們需要停下來加油。|gæs
shift|名詞|輪班；（動詞）轉移|I'm working the night shift this week.|我這週上夜班。|ʃɪft
net|名詞|網子；（形容詞）淨的|The ball went into the net.|球進了網。|nɛt
category|名詞|類別|Which category does this belong to?|這屬於哪一個類別？|ˋkætəˏgɔrɪ
secretary|名詞|祕書|My secretary will call you back.|我的祕書會回電給你。|ˋsɛkrəˏtɛrɪ
defense|名詞|防禦；辯護|The team has a strong defense.|這支球隊的防守很強。|dɪˋfɛns
quick|形容詞|快的|Can I ask a quick question?|我可以很快問個問題嗎？|kwɪk
cook|動詞|煮；（名詞）廚師|I cook at home most nights.|我大多在家煮晚餐。|kʊk
spread|動詞|塗抹；散布|Spread some butter on the bread.|在麵包上塗一些奶油。|sprɛd
nuclear|形容詞|核能的|They closed the nuclear power plant.|他們關閉了核電廠。|ˋnuklɪɚ
scale|名詞|磅秤；規模|The kitchen scale is broken.|廚房的磅秤壞了。|skel
driver|名詞|司機|The taxi driver was very helpful.|計程車司機很熱心。|ˋdraɪvɚ
ball|名詞|球|Kick the ball to me.|把球踢給我。|bɔl
cry|動詞|哭|Sad movies always make me cry.|悲傷的電影總是讓我哭。|kraɪ
introduction|名詞|介紹；引言|Let me give a short introduction.|讓我做個簡短的介紹。|ˏɪntrəˋdʌkʃən
requirement|名詞|要求、必要條件|English is a requirement for this job.|英文是這份工作的必要條件。|rɪˋkwaɪrmənt
north|名詞|北方|The airport is north of the city.|機場在城市的北邊。|nɔrθ
confirm|動詞|確認|I'd like to confirm my reservation.|我想確認我的預約。|kənˋfɝm
senior|形容詞|資深的；年長的|She is a senior manager.|她是資深經理。|ˋsinjɚ
photo|名詞|照片|Can I take a photo here?|這裡可以拍照嗎？|ˋfoto
refuse|動詞|拒絕|He refused to answer my question.|他拒絕回答我的問題。|rɪˋfjuz
transport|名詞|運輸；（動詞）運送|Public transport here is cheap.|這裡的大眾運輸很便宜。|ˋtrænspɔrt
emerge|動詞|出現、浮現|The sun emerged from behind the clouds.|太陽從雲後面露了出來。|ɪˋmɝdʒ
map|名詞|地圖|Can you show me on the map?|你可以在地圖上指給我看嗎？|mæp
concept|名詞|概念|It is a simple concept.|這是個簡單的概念。|ˋkɑnsɛpt
island|名詞|島|Taiwan is a beautiful island.|台灣是座美麗的島。|ˋaɪlənd
reform|名詞|改革|The country needs education reform.|這個國家需要教育改革。|rɪˋfɔrm
neither|限定詞|兩者都不|Neither answer is correct.|兩個答案都不正確。|ˋniðɚ
football|名詞|足球；美式足球|He plays football after school.|他放學後踢足球。|ˋfʊtˏbɔl
survive|動詞|存活、撐過|Did anyone survive the accident?|有人在事故中生還嗎？|sɚˋvaɪv
flight|名詞|班機|My flight was delayed.|我的班機延誤了。|flaɪt
left|形容詞|左邊的|Raise your left hand.|舉起你的左手。|lɛft
solve|動詞|解決|We need to solve this problem.|我們需要解決這個問題。|sɑlv
neighbor|名詞|鄰居|My neighbor has three cats.|我鄰居有三隻貓。|ˋnebɚ
background|名詞|背景|Tell me about your background.|跟我說說你的背景。|ˋbækˏgraʊnd
technique|名詞|技巧、技術|This is a new cooking technique.|這是新的烹飪技巧。|tɛkˋnik
traffic|名詞|交通、車流|Sorry I'm late. The traffic was heavy.|抱歉遲到了，路上塞車。|ˋtræfɪk
improvement|名詞|改善|I can see a big improvement.|我看得出有很大的進步。|ɪmˋpruvmənt
tool|名詞|工具|A phone is a useful learning tool.|手機是實用的學習工具。|tul
consequence|名詞|後果|You have to accept the consequences.|你必須承擔後果。|ˋkɑnsəkwəns
circumstance|名詞|情況、環境|Under the circumstances, we had no choice.|在這種情況下，我們別無選擇。|ˋsɝkəmˏstæns
smoke|動詞|抽菸；（名詞）煙|You can't smoke here.|這裡不能抽菸。|smok
reaction|名詞|反應|What was his reaction to the news?|他聽到消息有什麼反應？|rɪˋækʃən
rain|名詞|雨；（動詞）下雨|The rain stopped an hour ago.|雨一小時前停了。|ren
busy|形容詞|忙碌的|Are you busy tomorrow?|你明天忙嗎？|ˋbɪzɪ
lesson|名詞|課；教訓|I have a piano lesson at four.|我四點有鋼琴課。|ˋlɛsən
brain|名詞|大腦|Sleep helps your brain rest.|睡眠幫助大腦休息。|bren
mass|形容詞|大量的；（名詞）質量|These toys are for the mass market.|這些玩具是針對大眾市場的。|mæs
funny|形容詞|好笑的；奇怪的|She told me a funny story.|她跟我說了一個好笑的故事。|ˋfʌnɪ
contribute|動詞|貢獻、出（力、錢）|Everyone should contribute ideas.|每個人都應該提出想法。|kənˋtrɪbjut
failure|名詞|失敗|Don't be afraid of failure.|不要害怕失敗。|ˋfeljɚ
schedule|名詞|行程、時間表|My schedule is full this week.|我這週行程滿了。|ˋskɛdʒul
speaker|名詞|講者；喇叭|The first speaker was very interesting.|第一位講者很有趣。|ˋspikɚ
bottom|名詞|底部|Sign at the bottom of the page.|在頁面底部簽名。|ˋbɑtəm
adopt|動詞|採用；領養|They want to adopt a child.|他們想領養孩子。|əˋdɑpt
combine|動詞|結合|Combine the flour and the eggs.|把麵粉和蛋混在一起。|kəmˋbaɪn
mountain|名詞|山|We climbed the mountain in four hours.|我們四小時爬上了那座山。|ˋmaʊntən
waste|動詞|浪費；（名詞）浪費|Don't waste your time.|別浪費時間。|west
hide|動詞|躲藏、隱藏|The cat likes to hide under the sofa.|貓喜歡躲在沙發底下。|haɪd
marriage|名詞|婚姻|They have a happy marriage.|他們的婚姻很幸福。|ˋmærɪdʒ
ticket|名詞|票；罰單|How much is a ticket?|一張票多少錢？|ˋtɪkɪt
meal|名詞|一餐|Dinner is my favorite meal.|晚餐是我最喜歡的一餐。|mil
colleague|名詞|同事|I had lunch with a colleague.|我和同事吃了午餐。|ˋkɑlɪg
bag|名詞|包包、袋子|Do you need a bag?|你需要袋子嗎？|bæg
repeat|動詞|重複|Could you repeat that, please?|可以請你再說一次嗎？|rɪˋpit
equal|形容詞|平等的、相等的|Cut it into two equal parts.|把它切成相等的兩份。|ˋikwəl
expression|名詞|表情；表達方式|He had a strange expression on his face.|他臉上的表情很奇怪。|ɪkˋsprɛʃən
plus|介系詞|加上|Two plus three is five.|二加三等於五。|plʌs
extremely|副詞|極度、非常|It's extremely cold in January.|一月非常冷。|ɪkˋstrimlɪ
owner|名詞|擁有者、主人|Who is the owner of this car?|這台車的車主是誰？|ˋonɚ
plane|名詞|飛機|The plane landed safely.|飛機平安降落。|plen
commercial|形容詞|商業的；（名詞）廣告|This is a commercial area.|這裡是商業區。|kəˋmɝʃəl
lady|名詞|女士|Please help that old lady.|請幫忙那位老太太。|ˋledɪ
duty|名詞|責任；值班|It is my duty to help you.|幫助你是我的責任。|ˋdutɪ
strength|名詞|力量；長處|Patience is her greatest strength.|耐心是她最大的長處。|strɛŋkθ
connect|動詞|連接|I can't connect to the internet.|我連不上網路。|kəˋnɛkt
cultural|形容詞|文化的|There are many cultural differences.|有許多文化差異。|ˋkʌltʃərəl
arrange|動詞|安排|Can you arrange a meeting for Monday?|你可以安排星期一開會嗎？|əˋrendʒ
scheme|名詞|計畫、方案|The city started a bike sharing scheme.|這個城市開始了共享單車計畫。|skim
payment|名詞|付款|Your payment was successful.|你的付款成功了。|ˋpemənt
unfortunately|副詞|不幸地、可惜|Unfortunately, the show is sold out.|可惜，表演的票賣完了。|ʌnˋfɔrtʃənɪtlɪ
brief|形容詞|簡短的|Please keep it brief.|請簡短說明。|brif
bird|名詞|鳥|A bird is singing outside.|有隻鳥在外面唱歌。|bɝd
demonstrate|動詞|示範；證明|Let me demonstrate how it works.|讓我示範怎麼使用。|ˋdɛmənˏstret
contribution|名詞|貢獻|Thank you for your contribution.|謝謝你的貢獻。|ˏkɑntrəˋbjuʃən
appreciate|動詞|感謝；欣賞|I really appreciate your help.|我真的很感謝你的幫忙。|əˋpriʃɪˏet
chapter|名詞|章節|Read chapter three for tomorrow.|明天前讀完第三章。|ˋtʃæptɚ
secret|名詞|祕密|Can you keep a secret?|你能保守祕密嗎？|ˋsikrɪt
apparently|副詞|據說、看來|Apparently, he moved to Japan.|聽說他搬去日本了。|əˋpærəntlɪ
novel|名詞|小說|She is writing her first novel.|她正在寫第一本小說。|ˋnɑvəl
union|名詞|工會；聯盟|The workers joined a union.|工人們加入了工會。|ˋjunjən
burn|動詞|燃燒、燒焦|Don't burn the toast.|別把吐司烤焦了。|bɝn
trend|名詞|趨勢、流行|This is a new fashion trend.|這是新的時尚潮流。|trɛnd
initial|形容詞|最初的|My initial plan was different.|我最初的計畫不一樣。|ɪˋnɪʃəl
pleasure|名詞|愉快、榮幸|It was a pleasure to meet you.|很高興認識你。|ˋplɛʒɚ
suggestion|名詞|建議|Do you have any suggestions?|你有什麼建議嗎？|səˋdʒɛstʃən
critical|形容詞|關鍵的；批評的|Sleep is critical for good health.|睡眠對健康非常關鍵。|ˋkrɪtɪkəl
gather|動詞|聚集、收集|We gather at my parents' house every New Year.|我們每年過年都聚在爸媽家。|ˋgæðɚ
mostly|副詞|大部分、主要|I mostly eat at home.|我大多在家吃飯。|ˋmostlɪ
earth|名詞|地球；泥土|The earth moves around the sun.|地球繞著太陽轉。|ɝθ
pop|名詞|流行音樂；（動詞）突然出現|She listens to pop music.|她聽流行音樂。|pɑp
essential|形容詞|必要的|Water is essential for life.|水是生命不可或缺的。|ɪˋsɛnʃəl
desire|名詞|渴望|He has a strong desire to win.|他很渴望獲勝。|dɪˋzaɪr
promote|動詞|推廣；升職|They want to promote healthy eating.|他們想推廣健康飲食。|prəˋmot
currently|副詞|目前|I'm currently looking for a job.|我目前正在找工作。|ˋkɝəntlɪ
employ|動詞|雇用|The factory employs two hundred people.|這家工廠雇用兩百人。|ɪmˋplɔɪ
path|名詞|小路|Follow this path to the lake.|沿著這條小路走到湖邊。|pæθ
topic|名詞|主題|What is the topic of your talk?|你演講的主題是什麼？|ˋtɑpɪk
beach|名詞|海灘|Let's go to the beach this weekend.|這週末去海邊吧。|bitʃ
attract|動詞|吸引|The market attracts many tourists.|這個市場吸引很多觀光客。|əˋtrækt
engage|動詞|參與；吸引（注意）|Good teachers engage their students.|好老師能吸引學生投入。|ɪnˋgedʒ
powerful|形容詞|強大的|This is a powerful computer.|這是台效能強大的電腦。|ˋpaʊɚfəl
flower|名詞|花|He gave me flowers on my birthday.|他在我生日時送我花。|ˋflaʊɚ
crisis|名詞|危機|The country is in an economic crisis.|這個國家正處於經濟危機。|ˋkraɪsɪs
settle|動詞|解決；定居|They settled in a small town.|他們在一個小鎮定居。|ˋsɛtəl
boat|名詞|小船|We went to the island by boat.|我們搭船去島上。|bot
aid|名詞|援助|Do you have a first aid kit?|你有急救箱嗎？|ed
fan|名詞|粉絲；電風扇|I'm a big fan of yours.|我是你的忠實粉絲。|fæn
kitchen|名詞|廚房|Mom is in the kitchen.|媽媽在廚房。|ˋkɪtʃən
twice|副詞|兩次|I brush my teeth twice a day.|我一天刷兩次牙。|twaɪs
fresh|形容詞|新鮮的|These vegetables are very fresh.|這些蔬菜很新鮮。|frɛʃ
delay|名詞|延誤；（動詞）延誤|There is a delay of one hour.|延誤了一小時。|dɪˋle
safety|名詞|安全|Safety is our first concern.|安全是我們的首要考量。|ˋseftɪ
engineer|名詞|工程師|My cousin is an engineer.|我表哥是工程師。|ˏɛndʒəˋnɪr
quiet|形容詞|安靜的|Please be quiet in the library.|在圖書館請保持安靜。|ˋkwaɪət
insurance|名詞|保險|Do you have travel insurance?|你有旅遊保險嗎？|ɪnˋʃʊrəns
nurse|名詞|護理師|The nurse was very gentle.|那位護理師很溫柔。|nɝs
divide|動詞|分開、分成|Divide the class into two groups.|把全班分成兩組。|dɪˋvaɪd
length|名詞|長度|What is the length of this table?|這張桌子的長度是多少？|lɛŋkθ
investigation|名詞|調查|The police began an investigation.|警方展開調查。|ɪnˏvɛstəˋgeʃən
package|名詞|包裹|A package came for you today.|今天有你的包裹。|ˋpækɪdʒ
somewhere|副詞|某個地方|I left my phone somewhere.|我把手機忘在某個地方了。|ˋsʌmˏwɛr
expand|動詞|擴大|They plan to expand the store.|他們打算擴大店面。|ɪkˋspænd
commit|動詞|承諾投入；犯（罪）|I can't commit to a date yet.|我還不能確定日期。|kəˋmɪt
obvious|形容詞|明顯的|The answer is obvious.|答案很明顯。|ˋɑbvɪəs
jump|動詞|跳|The cat jumped onto the table.|貓跳上桌子。|dʒʌmp
weapon|名詞|武器|The police found a weapon in his car.|警方在他的車裡找到武器。|ˋwɛpən
relatively|副詞|相對地|The test was relatively easy.|考試相對簡單。|ˋrɛlətɪvlɪ
host|名詞|主人、主持人；（動詞）主辦|Our host cooked a wonderful dinner.|主人煮了一頓很棒的晚餐。|host
winter|名詞|冬天|It snows here in winter.|這裡冬天會下雪。|ˋwɪntɚ
district|名詞|區|This is the oldest district in the city.|這是城裡最古老的區。|ˋdɪstrɪkt
broad|形容詞|寬闊的、廣泛的|He has broad shoulders.|他的肩膀很寬。|brɔd
tire|名詞|輪胎；（動詞）使疲倦|I need to change a tire.|我需要換輪胎。|taɪr
spring|名詞|春天|The flowers bloom in spring.|花在春天綻放。|sprɪŋ
spirit|名詞|精神|I love your team spirit.|我喜歡你們的團隊精神。|ˋspɪrɪt
lunch|名詞|午餐|Do you want to have lunch together?|要一起吃午餐嗎？|lʌntʃ
actual|形容詞|實際的|The actual cost was much higher.|實際費用高出許多。|ˋæktʃuəl
pool|名詞|游泳池|Does the hotel have a pool?|飯店有游泳池嗎？|pul
battle|名詞|戰役、奮鬥|She won her battle with cancer.|她戰勝了癌症。|ˋbætəl
tradition|名詞|傳統|It's a family tradition.|這是我們家的傳統。|trəˋdɪʃən
cash|名詞|現金|Do you take cash?|你們收現金嗎？|kæʃ
hardly|副詞|幾乎不|I can hardly hear you.|我幾乎聽不到你說話。|ˋhɑrdlɪ
award|名詞|獎|She won an award for her book.|她的書得了獎。|əˋwɔrd
coach|名詞|教練|Our coach is very strict.|我們的教練很嚴格。|kotʃ
experiment|名詞|實驗|We did an experiment in science class.|我們在自然課做了實驗。|ɪkˋspɛrəmənt
consideration|名詞|考慮、體貼|Thank you for your consideration.|謝謝您的考慮。|kənˏsɪdəˋreʃən
strange|形容詞|奇怪的|I heard a strange noise.|我聽到奇怪的聲音。|strendʒ
code|名詞|密碼、代碼；程式碼|What is the door code?|門的密碼是什麼？|kod
possibly|副詞|可能|I may possibly be late.|我可能會晚到。|ˋpɑsəblɪ
threat|名詞|威脅|Plastic is a threat to sea animals.|塑膠對海洋動物是一大威脅。|θrɛt
accident|名詞|意外、事故|I saw a car accident this morning.|我今天早上看到一場車禍。|ˋæksədənt
impossible|形容詞|不可能的|Nothing is impossible.|沒有什麼是不可能的。|ɪmˋpɑsəbəl
revenue|名詞|營收|The company's revenue grew last year.|公司去年營收成長。|ˋrɛvəˏnu
enable|動詞|使能夠|This app enables you to learn anywhere.|這個應用程式讓你在哪裡都能學習。|ɪnˋebəl
afraid|形容詞|害怕的|I'm afraid of spiders.|我怕蜘蛛。|əˋfred
active|形容詞|活躍的、好動的|My grandfather is still very active.|我爺爺還是很有活力。|ˋæktɪv
conclude|動詞|下結論；結束|We can conclude that the plan works.|我們可以下結論，這個計畫可行。|kənˋklud
religious|形容詞|宗教的、虔誠的|My grandmother is very religious.|我奶奶很虔誠。|rɪˋlɪdʒəs
cancer|名詞|癌症|Smoking can cause cancer.|抽菸可能導致癌症。|ˋkænsɚ
convince|動詞|說服|I convinced him to stay.|我說服他留下來。|kənˋvɪns
vary|動詞|不同、變化|Prices vary from store to store.|每家店的價格不同。|ˋvɛrɪ
environmental|形容詞|環境的|We discussed environmental problems.|我們討論了環境問題。|ɪnˏvaɪrənˋmɛntəl
sun|名詞|太陽|Don't stay in the sun too long.|不要曬太陽太久。|sʌn
healthy|形容詞|健康的|I try to eat healthy food.|我盡量吃健康的食物。|ˋhɛlθɪ
blow|動詞|吹|Blow out the candles!|吹蠟燭吧！|blo
volume|名詞|音量；體積|Can you turn down the volume?|可以把音量調小嗎？|ˋvɑljum
location|名詞|地點|The location of the hotel is perfect.|飯店的地點非常好。|loˋkeʃən
invest|動詞|投資|He invests in the stock market.|他投資股市。|ɪnˋvɛst
proceed|動詞|繼續進行、前往|Please proceed to gate ten.|請前往十號登機門。|prəˋsid
wash|動詞|洗|I wash my car once a month.|我每個月洗一次車。|wɑʃ
actor|名詞|演員|Who is your favorite actor?|你最喜歡的演員是誰？|ˋæktɚ
glad|形容詞|高興的|I'm glad you like it.|很高興你喜歡。|glæd
tape|名詞|膠帶|I need some tape to close the box.|我需要膠帶把箱子封起來。|tep
whereas|連接詞|然而、而|I like tea, whereas my wife likes coffee.|我喜歡茶，而我太太喜歡咖啡。|wɛrˋæz
opposite|形容詞|相反的；對面的|He went in the opposite direction.|他往相反的方向走。|ˋɑpəzɪt
stone|名詞|石頭|The house is made of stone.|這間房子是用石頭蓋的。|ston
sum|名詞|總和、金額|He paid a large sum of money.|他付了一大筆錢。|sʌm
murder|名詞|謀殺|The book is about a murder.|這本書是關於一起謀殺案。|ˋmɝdɚ
monitor|動詞|監測；（名詞）螢幕|The doctor will monitor your heart.|醫生會監測你的心臟。|ˋmɑnətɚ
soldier|名詞|士兵|My uncle was a soldier.|我叔叔當過軍人。|ˋsoldʒɚ
finance|名詞|財務、金融|She has a job in finance.|她從事金融工作。|ˋfaɪnæns
hate|動詞|討厭|I hate getting up early.|我討厭早起。|het
egg|名詞|蛋|I had an egg for breakfast.|我早餐吃了一顆蛋。|ɛg
concert|名詞|演唱會、音樂會|We went to a concert last night.|我們昨晚去聽了演唱會。|ˋkɑnsɚt
shock|名詞|震驚|The news was a shock to us all.|這個消息讓我們都很震驚。|ʃɑk
comfortable|形容詞|舒服的|This sofa is very comfortable.|這張沙發很舒服。|ˋkʌmfɚtəbəl
usual|形容詞|平常的|I'll have the usual, please.|我要跟平常一樣的。|ˋjuʒuəl
carefully|副詞|小心地、仔細地|Please drive carefully.|請小心開車。|ˋkɛrfəlɪ
pack|動詞|打包；（名詞）一包|I need to pack my bags tonight.|我今晚需要打包行李。|pæk
recall|動詞|回想起|I can't recall his name.|我想不起他的名字。|rɪˋkɔl
wine|名詞|葡萄酒|Would you like red or white wine?|你要紅酒還是白酒？|waɪn
camera|名詞|相機|I forgot to bring my camera.|我忘了帶相機。|ˋkæmərə
swim|動詞|游泳|My son is learning to swim.|我兒子正在學游泳。|swɪm
manufacture|動詞|製造|They manufacture car parts.|他們製造汽車零件。|ˏmænjəˋfæktʃɚ
theater|名詞|劇院、電影院|The theater is next to the bank.|電影院在銀行旁邊。|ˋθiətɚ
cycle|名詞|循環；（動詞）騎腳踏車|We studied the water cycle at school.|我們在學校學過水循環。|ˋsaɪkəl
coffee|名詞|咖啡|I can't start my day without coffee.|沒有咖啡，我無法開始一天。|ˋkɔfɪ
totally|副詞|完全地|I totally agree with you.|我完全同意你。|ˋtotəlɪ
museum|名詞|博物館|The museum is closed on Mondays.|博物館星期一休館。|mjuˋzɪəm
visitor|名詞|訪客|We had a visitor this morning.|今天早上有訪客。|ˋvɪzɪtɚ
freedom|名詞|自由|I enjoy the freedom of living alone.|我享受獨居的自由。|ˋfridəm
construction|名詞|施工、建造|The road is under construction.|這條路正在施工。|kənˋstrʌkʃən
dear|形容詞|親愛的|She is a dear friend of mine.|她是我很親愛的朋友。|dɪr
objective|名詞|目標；（形容詞）客觀的|Our main objective is to save money.|我們的主要目標是省錢。|əbˋdʒɛktɪv
moreover|副詞|而且、此外|The room is small. Moreover, it is noisy.|房間很小，而且很吵。|mɔrˋovɚ
onto|介系詞|到…上面|The cat jumped onto my lap.|貓跳到我的腿上。|ˋɑntu
historical|形容詞|歷史的|I enjoy historical novels.|我喜歡歷史小說。|hɪˋstɔrɪkəl
oppose|動詞|反對|Many people oppose the new tax.|很多人反對新的稅。|əˋpoz
branch|名詞|分店；樹枝|The bank has a branch near my office.|這家銀行在我公司附近有分行。|bræntʃ
vehicle|名詞|車輛|Please move your vehicle.|請移動您的車輛。|ˋviɪkəl
scientist|名詞|科學家|She wants to be a scientist.|她想成為科學家。|ˋsaɪəntɪst
route|名詞|路線|What is the fastest route to the airport?|去機場最快的路線是哪一條？|rut
bind|動詞|綁；約束|Bind the papers together with string.|用繩子把這些紙綁在一起。|baɪnd
belong|動詞|屬於|Does this umbrella belong to you?|這把傘是你的嗎？|bɪˋlɔŋ
taste|動詞|嚐起來；（名詞）味道|This soup tastes great.|這湯嚐起來很棒。|test
tonight|副詞|今晚|What are we having tonight?|我們今晚吃什麼？|təˋnaɪt
fashion|名詞|時尚|She is interested in fashion.|她對時尚有興趣。|ˋfæʃən
danger|名詞|危險|His life is in danger.|他有生命危險。|ˋdendʒɚ
bomb|名詞|炸彈|They found an old bomb under the road.|他們在路底下發現一枚舊炸彈。|bɑm
army|名詞|軍隊|He spent two years in the army.|他在軍中待了兩年。|ˋɑrmɪ
dangerous|形容詞|危險的|It's dangerous to swim here.|在這裡游泳很危險。|ˋdendʒərəs
decrease|動詞|減少|We need to decrease our spending.|我們需要減少開支。|dɪˋkris
hurt|動詞|受傷、疼痛|My feet hurt.|我的腳好痛。|hɝt
council|名詞|議會、委員會|The city council approved the plan.|市議會通過了這項計畫。|ˋkaʊnsəl
editor|名詞|編輯|The editor changed the title.|編輯改了標題。|ˋɛdətɚ
normally|副詞|通常、正常地|I normally leave home at eight.|我通常八點出門。|ˋnɔrməlɪ
sight|名詞|景象；視力|The sunset was a beautiful sight.|夕陽的景象很美。|saɪt
generate|動詞|產生|The new store will generate more jobs.|這家新店會帶來更多工作機會。|ˋdʒɛnəˏret
gift|名詞|禮物；天賦|Thank you for the lovely gift.|謝謝你這麼棒的禮物。|gɪft
delivery|名詞|遞送|Delivery is free this week.|這週免運費。|dɪˋlɪvərɪ
deny|動詞|否認|Did he deny taking the money?|他否認拿了錢嗎？|dɪˋnaɪ
guest|名詞|客人|We have a guest staying with us.|我們有客人來住。|gɛst
anybody|代名詞|任何人|Is anybody home?|有人在家嗎？|ˋɛnɪˏbɑdɪ
bedroom|名詞|臥室|The apartment has one bedroom.|這間公寓有一間臥室。|ˋbɛdˏrum
quote|動詞|引用；報價；（名詞）引文|Can I quote you on that?|我可以引用你那句話嗎？|kwot
climb|動詞|爬|We will climb the hill tomorrow.|我們明天要爬那座山丘。|klaɪm
basically|副詞|基本上|Basically, I agree with you.|基本上我同意你。|ˋbesɪklɪ
violence|名詞|暴力|There is too much violence on TV.|電視上有太多暴力。|ˋvaɪələns
minister|名詞|部長|The minister answered our questions.|部長回答了我們的問題。|ˋmɪnəstɚ
mainly|副詞|主要地|I mainly use my phone for messages.|我主要用手機傳訊息。|ˋmenlɪ
mouth|名詞|嘴巴|Don't talk with your mouth full.|嘴裡有東西時不要說話。|maʊθ
noise|名詞|噪音|Where is that noise coming from?|那個噪音是從哪裡來的？|nɔɪz
manner|名詞|禮貌（manners）；方式|He has good manners.|他很有禮貌。|ˋmænɚ
gun|名詞|槍|The police officer carried a gun.|那名警察帶著槍。|gʌn
square|名詞|廣場；正方形|Let's meet in the town square.|我們在市鎮廣場見面吧。|skwɛr
occasion|名詞|場合、時刻|I wear this only on special occasions.|我只在特別的場合穿這件。|əˋkeʒən
familiar|形容詞|熟悉的|Your face looks familiar.|你看起來很面熟。|fəˋmɪljɚ
ignore|動詞|忽視、不理會|Just ignore him.|別理他就好。|ɪgˋnɔr
destroy|動詞|摧毀|The fire destroyed the building.|大火燒毀了那棟建築。|dɪˋstrɔɪ
affair|名詞|事務；外遇|That is a private affair.|那是私事。|əˋfɛr
civil|形容詞|公民的、民事的|She works as a civil engineer.|她是土木工程師。|ˋsɪvəl
locate|動詞|找出位置；位於|The hotel is located near the beach.|飯店位於海灘附近。|ˋloket
citizen|名詞|公民|He is a citizen of France.|他是法國公民。|ˋsɪtəzən
temperature|名詞|溫度、體溫|What's the temperature outside?|外面幾度？|ˋtɛmprətʃɚ
gold|名詞|黃金|This ring is made of gold.|這枚戒指是黃金做的。|gold
domestic|形容詞|國內的；家庭的|Domestic flights leave from this terminal.|國內班機從這個航廈出發。|dəˋmɛstɪk
load|動詞|裝載；載入；（名詞）負擔|Help me load the car.|幫我把東西裝上車。|lod
belief|名詞|信念|She has strong religious beliefs.|她有堅定的宗教信仰。|bɪˋlif
troop|名詞|部隊、軍隊|The troops will return home next month.|部隊下個月會回國。|trup
technical|形容詞|技術的|We have a small technical problem.|我們有個小小的技術問題。|ˋtɛknɪkəl
remind|動詞|提醒|Please remind me to call her.|請提醒我打電話給她。|rɪˋmaɪnd
arrangement|名詞|安排|We made other travel arrangements.|我們另外安排了行程。|əˋrendʒmənt
skin|名詞|皮膚|My skin is sensitive to the sun.|我的皮膚對陽光很敏感。|skɪn
prison|名詞|監獄|He spent five years in prison.|他坐了五年牢。|ˋprɪzən
switch|動詞|切換、更換；（名詞）開關|Can we switch seats?|我們可以換座位嗎？|swɪtʃ
acquire|動詞|獲得|It takes time to acquire a new skill.|學會新技能需要時間。|əˋkwaɪr
corporate|形容詞|公司的、企業的|The corporate office is in Taipei.|公司總部在台北。|ˋkɔrpərɪt
fairly|副詞|相當地；公平地|The test was fairly easy.|考試相當簡單。|ˋfɛrlɪ
wood|名詞|木頭|The table is made of wood.|這張桌子是木頭做的。|wʊd
participate|動詞|參加|Do you want to participate in the game?|你想參加遊戲嗎？|pɑrˋtɪsəˏpet
tough|形容詞|艱難的；堅韌的|It was a tough decision.|那是個艱難的決定。|tʌf
tear|名詞|眼淚；（動詞）撕破|She had tears in her eyes.|她眼裡含著淚。|tɪr
representative|名詞|代表|A representative will call you soon.|會有專員盡快打電話給您。|ˏrɛprəˋzɛntətɪv
capacity|名詞|容量；能力|The hall has a capacity of 500 people.|這個大廳可以容納 500 人。|kəˋpæsətɪ
border|名詞|邊界|We crossed the border by bus.|我們搭巴士越過邊境。|ˋbɔrdɚ
shake|動詞|搖動；握（手）|Shake the bottle before you open it.|打開前先搖一搖瓶子。|ʃek
assessment|名詞|評估|The teacher gave a fair assessment.|老師給了公平的評估。|əˋsɛsmənt
shoe|名詞|鞋子|I have a hole in my shoe.|我的鞋子破了一個洞。|ʃu
ought|助動詞|應該（ought to）|You ought to rest.|你應該休息。|ɔt
ad|名詞|廣告|I saw an ad for this job.|我看到這份工作的廣告。|æd
fee|名詞|費用|Is there an entrance fee?|需要門票費嗎？|fi
hall|名詞|大廳、走廊|The bathroom is down the hall.|洗手間在走廊那頭。|hɔl
regulation|名詞|規定、法規|This is a new safety regulation.|這是新的安全規定。|ˏrɛgjəˋleʃən
escape|動詞|逃跑|The bird escaped from its cage.|鳥從籠子裡逃走了。|ɪˋskep
studio|名詞|工作室；攝影棚|She has her own art studio.|她有自己的藝術工作室。|ˋstudɪˏo
proper|形容詞|適當的、正確的|You need proper shoes for hiking.|健行需要合適的鞋子。|ˋprɑpɚ
relax|動詞|放鬆|Just relax and enjoy the show.|放輕鬆，好好看表演。|rɪˋlæks
tourist|名詞|觀光客|The town is full of tourists in summer.|夏天鎮上滿是觀光客。|ˋtʊrɪst
component|名詞|零件、組成部分|Trust is a key component of teamwork.|信任是團隊合作的關鍵要素。|kəmˋponənt
afford|動詞|負擔得起|I can't afford a new car.|我買不起新車。|əˋfɔrd
lawyer|名詞|律師|You should talk to a lawyer.|你應該找律師談談。|ˋlɔjɚ
suspect|動詞|懷疑；（名詞）嫌疑犯|I suspect he is not telling the truth.|我懷疑他沒說實話。|səˋspɛkt
cup|名詞|杯子|Would you like a cup of coffee?|你想喝杯咖啡嗎？|kʌp
description|名詞|描述|Can you give me a description of the bag?|你可以描述一下那個包包嗎？|dɪˋskrɪpʃən
confidence|名詞|信心|Practice will give you confidence.|練習會給你信心。|ˋkɑnfədəns
industrial|形容詞|工業的|This is an industrial area.|這裡是工業區。|ɪnˋdʌstrɪəl
complain|動詞|抱怨|He complains about everything.|他什麼都抱怨。|kəmˋplen
perspective|名詞|觀點|Try to see it from my perspective.|試著從我的角度看。|pɚˋspɛktɪv
error|名詞|錯誤|There is an error in the bill.|帳單有錯。|ˋɛrɚ
arrest|動詞|逮捕|The police arrested two men.|警方逮捕了兩名男子。|əˋrɛst
assess|動詞|評估|We need to assess the damage first.|我們需要先評估損害。|əˋsɛs
register|動詞|註冊、登記|You can register online.|你可以在網路上註冊。|ˋrɛdʒɪstɚ
asset|名詞|資產；有用的人|She is a great asset to the team.|她是團隊的一大資產。|ˋæsɛt
signal|名詞|訊號|There is no phone signal here.|這裡沒有手機訊號。|ˋsɪgnəl
finger|名詞|手指|I cut my finger with a knife.|我被刀子割到手指。|ˋfɪŋgɚ
relevant|形容詞|相關的|Do you have any relevant experience?|你有相關經驗嗎？|ˋrɛləvənt
explore|動詞|探索|We explored the old town on foot.|我們走路探索老城區。|ɪkˋsplɔr
leadership|名詞|領導力|She has strong leadership skills.|她有很強的領導能力。|ˋlidɚˏʃɪp
commitment|名詞|承諾、投入|Having a dog is a big commitment.|養狗是很大的承諾。|kəˋmɪtmənt
wake|動詞|醒來、叫醒|Please wake me up at six.|請六點叫醒我。|wek
necessarily|副詞|必然地|Expensive does not necessarily mean good.|貴不一定就是好。|ˏnɛsəˋsɛrəlɪ
bright|形容詞|明亮的；聰明的|The room is bright and clean.|房間明亮又乾淨。|braɪt
frame|名詞|框架|I bought a frame for this photo.|我為這張照片買了相框。|frem
slowly|副詞|慢慢地|Could you speak more slowly?|你可以說慢一點嗎？|ˋslolɪ
bond|名詞|情感連結；債券|There is a strong bond between them.|他們之間有很深的情感。|bɑnd
hire|動詞|雇用；租用|We need to hire more staff.|我們需要雇用更多員工。|haɪr
hole|名詞|洞|There is a hole in my sock.|我的襪子上有個洞。|hol
tie|動詞|綁；（名詞）領帶|Can you tie your shoes?|你會綁鞋帶嗎？|taɪ
internal|形容詞|內部的|This is an internal matter.|這是內部的事。|ɪnˋtɝnəl
chain|名詞|鏈子；連鎖店|My bike chain is broken.|我的腳踏車鏈條斷了。|tʃen
literature|名詞|文學|I studied English literature.|我讀的是英國文學。|ˋlɪtərətʃɚ
victim|名詞|受害者|The victim is recovering in the hospital.|受害者正在醫院休養。|ˋvɪktɪm
threaten|動詞|威脅|Don't threaten me.|不要威脅我。|ˋθrɛtən
division|名詞|部門；劃分；除法|He runs the sales division.|他負責業務部門。|dɪˋvɪʒən
secure|形容詞|安全的、穩固的|Is this website secure?|這個網站安全嗎？|sɪˋkjʊr
amaze|動詞|使驚訝|Your memory always amazes me.|你的記憶力總是讓我驚訝。|əˋmez
device|名詞|裝置|You can use this device anywhere.|這個裝置在哪裡都能用。|dɪˋvaɪs
birth|名詞|出生|What is your date of birth?|你的出生日期是什麼？|bɝθ
forest|名詞|森林|We walked through the forest.|我們走過森林。|ˋfɔrɪst
label|名詞|標籤|Read the label before you wash it.|洗之前先看標籤。|ˋlebəl
root|名詞|根；根源|This plant has deep roots.|這種植物的根很深。|rut
factory|名詞|工廠|He works at a car factory.|他在汽車工廠工作。|ˋfæktərɪ
expense|名詞|開支|Rent is my biggest expense.|房租是我最大的開銷。|ɪkˋspɛns
channel|名詞|頻道；管道|What channel is the game on?|比賽在哪一台播？|ˋtʃænəl
investigate|動詞|調查|The police will investigate the accident.|警方會調查這起事故。|ɪnˋvɛstəˏget
recommendation|名詞|推薦|Do you have any recommendations?|你有什麼推薦的嗎？|ˏrɛkəmənˋdeʃən
rank|動詞|排名；（名詞）等級|This school ranks first in the city.|這所學校在全市排名第一。|ræŋk
typical|形容詞|典型的|This is a typical Taiwanese breakfast.|這是典型的台灣早餐。|ˋtɪpɪkəl
west|名詞|西方|The sun sets in the west.|太陽從西邊落下。|wɛst
friendly|形容詞|友善的|The people here are very friendly.|這裡的人很友善。|ˋfrɛndlɪ
resident|名詞|居民|Only residents can park here.|只有居民可以在這裡停車。|ˋrɛzɪdənt
provision|名詞|供應；條款|The provision of clean water is important.|提供乾淨的水很重要。|prəˋvɪʒən
concentrate|動詞|專心|I can't concentrate with the TV on.|開著電視我沒辦法專心。|ˋkɑnsənˏtret
plenty|代名詞|充足、很多（plenty of）|We have plenty of time.|我們有很多時間。|ˋplɛntɪ
export|動詞|出口|The country exports a lot of fruit.|這個國家出口很多水果。|ɪkˋspɔrt
entirely|副詞|完全地|It was entirely my fault.|這完全是我的錯。|ɪnˋtaɪrlɪ
strongly|副詞|強烈地|I strongly disagree with you.|我強烈反對你的看法。|ˋstrɔŋlɪ
bridge|名詞|橋|We walked across the bridge.|我們走過那座橋。|brɪdʒ
consist|動詞|由…組成（consist of）|The team consists of ten people.|這個團隊由十個人組成。|kənˋsɪst
graduate|動詞|畢業；（名詞）畢業生|When did you graduate?|你什麼時候畢業的？|ˋgrædʒuˏet
brand|名詞|品牌|Which brand do you prefer?|你比較喜歡哪個品牌？|brænd
moral|形容詞|道德的|It is a moral question.|這是道德問題。|ˋmɔrəl
insist|動詞|堅持|I insist on paying for dinner.|我堅持要付晚餐錢。|ɪnˋsɪst
combination|名詞|組合|Blue and white is a nice combination.|藍色和白色是很好的搭配。|ˏkɑmbəˋneʃən
abuse|名詞|濫用；虐待|Drug abuse is a serious problem.|藥物濫用是嚴重的問題。|əˋbjus
ice|名詞|冰|No ice in my drink, please.|我的飲料不要加冰。|aɪs
principal|名詞|校長；（形容詞）主要的|The principal knows every student's name.|校長知道每個學生的名字。|ˋprɪnsəpəl
master|名詞|大師、主人；（動詞）精通|He is a master of Chinese cooking.|他是中式料理大師。|ˋmæstɚ
definitely|副詞|一定、肯定|I will definitely come back.|我一定會再來。|ˋdɛfənɪtlɪ
session|名詞|一節、一段（活動時間）|The training session lasts an hour.|訓練課程一節一小時。|ˋsɛʃən
grade|名詞|成績；年級|She got a good grade in math.|她數學成績很好。|gred
nevertheless|副詞|儘管如此|It was raining. Nevertheless, we went out.|當時在下雨，儘管如此，我們還是出門了。|ˏnɛvɚðəˋlɛs
predict|動詞|預測|Nobody can predict the future.|沒有人能預測未來。|prɪˋdɪkt
previously|副詞|先前、以前|She previously worked at a bank.|她以前在銀行上班。|ˋprivɪəslɪ
protection|名詞|保護|Sunglasses give protection from the sun.|太陽眼鏡能抵擋陽光。|prəˋtɛkʃən
largely|副詞|主要、大部分|His success is largely due to hard work.|他的成功主要歸功於努力。|ˋlɑrdʒlɪ
wed|動詞|結婚|They plan to wed in the spring.|他們打算春天結婚。|wɛd
rent|名詞|租金；（動詞）租|My rent went up this year.|我的房租今年漲了。|rɛnt
shot|名詞|打針；射擊|I got a flu shot yesterday.|我昨天打了流感疫苗。|ʃɑt
appearance|名詞|外表；出現|He doesn't care about his appearance.|他不在意自己的外表。|əˋpɪrəns
reasonable|形容詞|合理的|The price is quite reasonable.|價格相當合理。|ˋrizənəbəl
guarantee|動詞|保證；（名詞）保證|I can't guarantee that it will work.|我不能保證這會有用。|ˏgærənˋti
till|介系詞|直到|The shop is open till nine.|這家店開到九點。|tɪl
theme|名詞|主題|The theme of the party is the sea.|派對的主題是大海。|θim
judgment|名詞|判斷|I trust your judgment.|我相信你的判斷。|ˋdʒʌdʒmənt
odd|形容詞|奇怪的；奇數的|That's odd. The door is open.|真奇怪，門是開著的。|ɑd
approve|動詞|批准、贊成|My boss has to approve the plan.|這個計畫必須由我主管批准。|əˋpruv
loan|名詞|貸款|I took out a loan to buy a house.|我貸款買房子。|lon
definition|名詞|定義|What is the definition of this word?|這個字的定義是什麼？|ˏdɛfəˋnɪʃən
elect|動詞|選舉、選出|They will elect a new leader.|他們將選出新的領導人。|ɪˋlɛkt
atmosphere|名詞|氣氛；大氣|This restaurant has a nice atmosphere.|這家餐廳氣氛很好。|ˋætməˏsfɪr
farmer|名詞|農夫|The farmer sells his own vegetables.|這位農夫賣自己種的菜。|ˋfɑrmɚ
comparison|名詞|比較|In comparison, this one is cheaper.|相較之下，這個比較便宜。|kəmˋpærəsən
characteristic|名詞|特徵|Patience is a characteristic of good teachers.|耐心是好老師的特質。|ˏkærɪktəˋrɪstɪk
license|名詞|執照|Can I see your driver's license?|可以看一下你的駕照嗎？|ˋlaɪsəns
rely|動詞|依賴（rely on）|You can rely on me.|你可以依靠我。|rɪˋlaɪ
narrow|形容詞|狹窄的|The street is too narrow for cars.|這條街太窄，車子過不去。|ˋnæro
succeed|動詞|成功|I know you will succeed.|我知道你會成功。|səkˋsid
identity|名詞|身分|Please show proof of identity.|請出示身分證明。|aɪˋdɛntətɪ
desk|名詞|書桌|Your letter is on my desk.|你的信在我的桌上。|dɛsk
permit|動詞|允許；（名詞）許可證|Smoking is not permitted here.|這裡不允許抽菸。|pɚˋmɪt
seriously|副詞|認真地、嚴重地|He takes his job very seriously.|他對工作非常認真。|ˋsɪrɪəslɪ
wild|形容詞|野生的；瘋狂的|We saw wild monkeys in the mountains.|我們在山上看到野生猴子。|waɪld
empty|形容詞|空的|The fridge is empty.|冰箱是空的。|ˋɛmptɪ
commission|名詞|佣金；委員會|She earns a commission on every sale.|她每筆銷售都能賺佣金。|kəˋmɪʃən
unique|形容詞|獨特的|Everyone's voice is unique.|每個人的聲音都是獨一無二的。|juˋnik
association|名詞|協會；關聯|He joined the teachers' association.|他加入了教師協會。|əˏsosɪˋeʃən
instrument|名詞|樂器；儀器|Do you play a musical instrument?|你會演奏樂器嗎？|ˋɪnstrəmənt
investor|名詞|投資人|The company is looking for investors.|這家公司正在找投資人。|ɪnˋvɛstɚ
practical|形容詞|實用的、實際的|This is a practical gift.|這是實用的禮物。|ˋpræktɪkəl
tea|名詞|茶|I'd like some hot tea.|我想要一些熱茶。|ti
lovely|形容詞|美好的、可愛的|What a lovely garden!|多麼漂亮的花園！|ˋlʌvlɪ
soft|形容詞|柔軟的|This pillow is too soft for me.|這個枕頭對我來說太軟了。|sɔft
row|名詞|一排、一列|We sat in the front row.|我們坐在第一排。|ro
youth|名詞|年輕時期|He played basketball in his youth.|他年輕時打籃球。|juθ
lock|動詞|鎖上；（名詞）鎖|Did you lock the door?|你有鎖門嗎？|lɑk
fuel|名詞|燃料；（動詞）加油|The car is running low on fuel.|這台車快沒油了。|ˋfjuəl
expectation|名詞|期望|The hotel did not meet our expectations.|這間飯店沒有達到我們的期望。|ˏɛkspɛkˋteʃən
employment|名詞|就業、工作|She found full-time employment last month.|她上個月找到了全職工作。|ɪmˋplɔɪmənt
celebrate|動詞|慶祝|How do you want to celebrate your birthday?|你想怎麼慶祝生日？|ˋsɛləˏbret
sexual|形容詞|與性有關的|The clinic gives advice on sexual health.|這間診所提供性健康方面的建議。|ˋsɛkʃuəl
shoulder|名詞|肩膀|My shoulder hurts after work.|我下班後肩膀會痛。|ˋʃoldɚ
breath|名詞|呼吸、一口氣|Take a deep breath and relax.|深呼吸，放輕鬆。|brɛθ
increasingly|副詞|越來越|It is increasingly hard to find parking here.|這裡越來越難找到停車位。|ɪnˋkrisɪŋlɪ
import|動詞|進口；（名詞）進口|We import coffee from Brazil.|我們從巴西進口咖啡。|ɪmˋpɔrt
bottle|名詞|瓶子|I always carry a bottle of water.|我總是帶著一瓶水。|ˋbɑtəl
ourselves|代名詞|我們自己|We painted the room ourselves.|我們自己粉刷了房間。|aʊrˋsɛlvz
sheet|名詞|一張（紙）、床單|Write your name on this sheet of paper.|把你的名字寫在這張紙上。|ʃit
engine|名詞|引擎|The engine makes a strange noise.|引擎發出奇怪的聲音。|ˋɛndʒɪn
cast|名詞|演員陣容|The movie has a great cast.|這部電影的演員陣容很棒。|kæst
notion|名詞|想法、觀念|I don't agree with the notion that money is everything.|我不同意「錢就是一切」這種想法。|ˋnoʃən
conservative|形容詞|保守的|My parents are quite conservative about spending.|我爸媽花錢很保守。|kənˋsɝvətɪv
journey|名詞|旅程|The journey took about six hours.|這趟路花了大約六小時。|ˋdʒɝnɪ
opposition|名詞|反對|There was strong opposition to the plan.|這個計畫遭到強烈反對。|ˏɑpəˋzɪʃən
relief|名詞|鬆一口氣、緩解|It was a relief to hear your voice.|聽到你的聲音，我鬆了一口氣。|rɪˋlif
debt|名詞|債務|He finally paid off his debt.|他終於還清了債務。|dɛt
honor|名詞|榮幸、榮譽|It is an honor to meet you.|很榮幸認識你。|ˋɑnɚ
outcome|名詞|結果|We are happy with the outcome of the meeting.|我們對會議的結果很滿意。|ˋaʊtˏkʌm
blame|動詞|責怪；（名詞）責任|Don't blame yourself for the mistake.|不要因為這個錯誤責怪自己。|blem
explanation|名詞|解釋|Thank you for your clear explanation.|謝謝你清楚的解釋。|ˏɛkspləˋneʃən
arise|動詞|出現、發生|Call me if any problems arise.|如果出現任何問題，打電話給我。|əˋraɪz
musical|形容詞|音樂的|Can you play any musical instruments?|你會演奏任何樂器嗎？|ˋmjuzɪkəl
recover|動詞|恢復、康復|She needs a week to recover from the flu.|她需要一週才能從流感中康復。|rɪˋkʌvɚ
dad|名詞|爸爸|My dad cooks better than I do.|我爸煮得比我好吃。|dæd
stretch|動詞|伸展；（名詞）伸展|I stretch for five minutes every morning.|我每天早上伸展五分鐘。|strɛtʃ
declare|動詞|宣布、申報|Do you have anything to declare?|你有東西要申報嗎？（海關用語）|dɪˋklɛr
retire|動詞|退休|My boss plans to retire next year.|我的主管打算明年退休。|rɪˋtaɪr
tiny|形容詞|極小的|They live in a tiny apartment.|他們住在一間很小的公寓。|ˋtaɪnɪ
careful|形容詞|小心的|Be careful, the plate is hot.|小心，盤子很燙。|ˋkɛrfəl
suitable|形容詞|適合的|This movie is not suitable for children.|這部電影不適合兒童。|ˋsutəbəl
native|形容詞|母語的、本地的；（名詞）本地人|English is not my native language.|英文不是我的母語。|ˋnetɪv
fruit|名詞|水果|I eat fruit after lunch.|我午餐後吃水果。|frut
analyze|動詞|分析|We need to analyze the sales numbers.|我們需要分析銷售數字。|ˋænəˏlaɪz
witness|名詞|目擊者；（動詞）目擊|The police are looking for a witness.|警方正在尋找目擊者。|ˋwɪtnɪs
mail|名詞|郵件；（動詞）寄|Is there any mail for me today?|今天有我的郵件嗎？|mel
terrible|形容詞|糟糕的|The traffic was terrible this morning.|今天早上的交通很糟。|ˋtɛrəbəl
researcher|名詞|研究人員|She works as a researcher at a university.|她在大學擔任研究人員。|rɪˋsɝtʃɚ
ordinary|形容詞|普通的|It was just an ordinary Monday.|那只是一個普通的星期一。|ˋɔrdəˏnɛrɪ
selection|名詞|選擇、挑選|This store has a wide selection of shoes.|這家店有很多鞋子可以選。|səˋlɛkʃən
anywhere|副詞|任何地方|I can't find my keys anywhere.|我到處都找不到鑰匙。|ˋɛnɪˏwɛr
mental|形容詞|心理的、精神的|Sleep is important for your mental health.|睡眠對心理健康很重要。|ˋmɛntəl
participant|名詞|參加者|Each participant will get a free book.|每位參加者都會得到一本免費的書。|pɑrˋtɪsəpənt
vision|名詞|視力、願景|Reading in the dark is bad for your vision.|在暗處看書對視力不好。|ˋvɪʒən
personality|名詞|個性|She has a warm personality.|她的個性很溫暖。|ˏpɝsəˋnælətɪ
specifically|副詞|專門地、明確地|This chair is made specifically for children.|這張椅子是專門為兒童做的。|spɪˋsɪfɪklɪ
fat|名詞|脂肪；（形容詞）胖的|This milk has no fat.|這種牛奶不含脂肪。|fæt
entry|名詞|進入|The sign says "No entry."|標示寫著「禁止進入」。|ˋɛntrɪ
fellow|形容詞|同伴的、同類的|I had lunch with my fellow workers.|我和同事一起吃午餐。|ˋfɛlo
chemical|名詞|化學物質|Keep these chemicals away from children.|把這些化學物質放在兒童拿不到的地方。|ˋkɛmɪkəl
capture|動詞|捕捉、抓住|This photo captures the moment perfectly.|這張照片完美地捕捉了那一刻。|ˋkæptʃɚ
tip|名詞|訣竅、小費|Do you have any tips for learning English?|你有什麼學英文的訣竅嗎？|tɪp
discount|名詞|折扣|Can I get a discount if I buy two?|如果買兩個，可以打折嗎？|ˋdɪskaʊnt
peak|名詞|高峰、山頂|Avoid the subway during peak hours.|尖峰時間不要搭捷運。|pik
chairman|名詞|主席、董事長|The chairman opened the meeting.|主席宣布會議開始。|ˋtʃɛrmən
proportion|名詞|比例|A large proportion of our customers are students.|我們的顧客有很大比例是學生。|prəˋpɔrʃən
ear|名詞|耳朵|He whispered something in my ear.|他在我耳邊小聲說了一些話。|ɪr
disappear|動詞|消失|My phone just disappeared from the desk.|我的手機就這樣從桌上消失了。|ˏdɪsəˋpɪr
shout|動詞|大喊；（名詞）喊叫|You don't have to shout, I can hear you.|你不用大喊，我聽得到。|ʃaʊt
yard|名詞|院子|The kids are playing in the yard.|孩子們在院子裡玩。|jɑrd
constant|形容詞|持續不斷的|The constant noise keeps me awake.|持續不斷的噪音讓我睡不著。|ˋkɑnstənt
significantly|副詞|明顯地、大幅地|Prices have gone up significantly this year.|今年物價大幅上漲。|sɪgˋnɪfɪkəntlɪ
hill|名詞|小山、山坡|Our school is on top of a hill.|我們學校在山坡上。|hɪl
considerable|形容詞|相當多的|The project took a considerable amount of time.|這個專案花了相當多的時間。|kənˋsɪdərəbəl
instruction|名詞|指示、說明|Please read the instructions first.|請先閱讀說明。|ɪnˋstrʌkʃən
intelligence|名詞|智力、智慧|Dogs show a lot of intelligence.|狗展現出很高的智力。|ɪnˋtɛlədʒəns
ideal|形容詞|理想的|This is an ideal place for a picnic.|這裡是野餐的理想地點。|aɪˋdil
folk|名詞|人們（常用 folks）|The folks in this town are friendly.|這個小鎮的人很友善。|fok
surely|副詞|一定、想必|Surely you remember her name.|你一定記得她的名字吧。|ˋʃʊrlɪ
guard|名詞|警衛；（動詞）看守|The guard asked to see my card.|警衛要求看我的證件。|gɑrd
cat|名詞|貓|The cat is sleeping on my chair.|貓正睡在我的椅子上。|kæt
somewhat|副詞|有點、稍微|I was somewhat surprised by his answer.|他的回答讓我有點驚訝。|ˋsʌmˏwɑt
kiss|動詞|親吻；（名詞）吻|She kissed her son good night.|她親了兒子，跟他說晚安。|kɪs
presentation|名詞|簡報|I have to give a presentation tomorrow.|我明天要做簡報。|ˏprɛzənˋteʃən
joint|形容詞|共同的、聯合的|It was a joint decision.|這是共同的決定。|dʒɔɪnt
compete|動詞|競爭|Small shops can't compete with big stores.|小商店無法和大賣場競爭。|kəmˋpit
poll|名詞|民意調查|A recent poll shows that most people agree.|最近的民調顯示，大多數人同意。|pol
weak|形容詞|虛弱的、弱的|I still feel weak after being sick.|生病之後，我還是覺得很虛弱。|wik
faith|名詞|信心、信仰|I have faith in you.|我對你有信心。|feθ
reduction|名詞|減少|We noticed a reduction in costs.|我們注意到成本減少了。|rɪˋdʌkʃən
reserve|動詞|預訂|I'd like to reserve a table for two.|我想預訂兩個人的位子。|rɪˋzɝv
complaint|名詞|抱怨、投訴|We received a complaint from a customer.|我們收到一位顧客的投訴。|kəmˋplent
bore|動詞|使人厭煩|Long meetings bore me.|冗長的會議讓我很厭煩。|bɔr
mission|名詞|任務、使命|Their mission is to help homeless people.|他們的使命是幫助無家可歸的人。|ˋmɪʃən
somehow|副詞|不知怎麼地、設法|Somehow I lost my ticket.|不知怎麼地，我把票弄丟了。|ˋsʌmˏhaʊ
tone|名詞|語氣、音調|I didn't like his tone.|我不喜歡他的語氣。|ton
neighborhood|名詞|鄰近地區、社區|There is a nice park in my neighborhood.|我家附近有一座不錯的公園。|ˋnebɚˏhʊd
passenger|名詞|乘客|All passengers must wear seat belts.|所有乘客都必須繫安全帶。|ˋpæsəndʒɚ
justice|名詞|正義、公平|The family is asking for justice.|這家人要求伸張正義。|ˋdʒʌstɪs
phase|名詞|階段|The project is in its final phase.|這個專案在最後階段。|fez
thin|形容詞|薄的、瘦的|This jacket is too thin for winter.|這件外套在冬天穿太薄了。|θɪn
rush|動詞|趕緊、匆忙；（名詞）匆忙|Don't rush, we have plenty of time.|不用趕，我們時間很多。|rʌʃ
formal|形容詞|正式的|Do I need to wear formal clothes?|我需要穿正式的服裝嗎？|ˋfɔrməl
religion|名詞|宗教|People of every religion are welcome here.|這裡歡迎各種宗教的人。|rɪˋlɪdʒən
employer|名詞|雇主|My employer pays for the training.|我的雇主負擔訓練費用。|ɪmˋplɔɪɚ
reject|動詞|拒絕|The bank rejected my application.|銀行拒絕了我的申請。|rɪˋdʒɛkt
latter|名詞|後者|Between tea and coffee, I prefer the latter.|茶和咖啡之間，我比較喜歡後者。|ˋlætɚ
plate|名詞|盤子|Put the food on a clean plate.|把食物放在乾淨的盤子上。|plet
ban|動詞|禁止；（名詞）禁令|The school banned phones in class.|學校禁止上課使用手機。|bæn
steal|動詞|偷|Someone tried to steal my bike.|有人想偷我的腳踏車。|stil
protest|名詞|抗議；（動詞）抗議|Thousands of people joined the protest.|數千人參加了抗議。|ˋprotɛst
index|名詞|索引、指數|Look for the topic in the index.|在索引裡找這個主題。|ˋɪndɛks
sad|形容詞|難過的|The ending of the movie made me sad.|電影的結局讓我很難過。|sæd
frequently|副詞|經常|He frequently works late.|他經常工作到很晚。|ˋfrikwəntlɪ
circle|名詞|圓圈|The children sat in a circle.|孩子們圍成一圈坐著。|ˋsɝkəl
helpful|形容詞|有幫助的|Your advice was really helpful.|你的建議真的很有幫助。|ˋhɛlpfəl
command|名詞|命令、指令|The dog understands simple commands.|這隻狗聽得懂簡單的指令。|kəˋmænd
attractive|形容詞|吸引人的|The price looks attractive.|這個價格看起來很吸引人。|əˋtræktɪv
sick|形容詞|生病的|I stayed home because I was sick.|我因為生病待在家。|sɪk
impression|名詞|印象|She made a good first impression.|她給人很好的第一印象。|ɪmˋprɛʃən
unable|形容詞|無法的|I am unable to attend the meeting.|我無法出席會議。|ʌnˋebəl
joke|名詞|笑話、玩笑；（動詞）開玩笑|He told a joke, but nobody laughed.|他講了一個笑話，但沒有人笑。|dʒok
sky|名詞|天空|There are no clouds in the sky.|天空中沒有雲。|skaɪ
column|名詞|欄、專欄、柱子|Add the numbers in the first column.|把第一欄的數字加起來。|ˋkɑləm
electronic|形容詞|電子的|Please turn off all electronic devices.|請關閉所有電子設備。|ɪlɛkˋtrɑnɪk
impose|動詞|強加、實施|The city imposed a new tax on hotels.|市政府對飯店實施新的稅。|ɪmˋpoz
criminal|名詞|罪犯|The police caught the criminal.|警方抓到了罪犯。|ˋkrɪmənəl
besides|副詞|而且、此外|I'm tired. Besides, it's raining.|我累了，而且正在下雨。|bɪˋsaɪdz
properly|副詞|適當地、正確地|The door doesn't close properly.|這扇門關不好。|ˋprɑpɚlɪ
ancient|形容詞|古老的|We visited an ancient temple.|我們參觀了一座古老的寺廟。|ˋenʃənt
coast|名詞|海岸|We drove along the coast.|我們沿著海岸開車。|kost
ill|形容詞|生病的|He has been ill for a week.|他已經病了一個星期。|ɪl
kick|動詞|踢；（名詞）踢|Don't kick the back of my seat.|不要踢我的椅背。|kɪk
closely|副詞|仔細地、密切地|Look closely at this picture.|仔細看這張圖。|ˋkloslɪ
multiple|形容詞|多個的|I have called him multiple times.|我打了很多次電話給他。|ˋmʌltəpəl
yield|動詞|產生、帶來|The study yielded surprising results.|這項研究產生了令人意外的結果。|jild
via|介系詞|經由、透過|Please send me the file via email.|請用電子郵件把檔案寄給我。|ˋvaɪə
legislation|名詞|法規、立法|New legislation protects renters.|新的法規保障租屋的人。|ˏlɛdʒəˋsleʃən
county|名詞|縣、郡|He grew up in a small county.|他在一個小縣長大。|ˋkaʊntɪ
unlike|介系詞|不像、和…不同|Unlike my sister, I love spicy food.|我和姊姊不同，很愛吃辣。|ʌnˋlaɪk
mobile|形容詞|行動的、可移動的|What is your mobile number?|你的手機號碼是多少？|ˋmobəl
assistant|名詞|助理|Her assistant will answer your questions.|她的助理會回答你的問題。|əˋsɪstənt
implement|動詞|實施、執行|We will implement the new system in May.|我們會在五月實施新系統。|ˋɪmpləˏmɛnt
chart|名詞|圖表|This chart shows our monthly sales.|這張圖表顯示我們每個月的銷售額。|tʃɑrt
attach|動詞|附上、貼上|I forgot to attach the file.|我忘了附上檔案。|əˋtætʃ
hell|名詞|地獄、極糟的經歷|The last week at work was hell.|上星期的工作簡直是地獄。|hɛl
everywhere|副詞|到處|I looked everywhere for my glasses.|我到處找我的眼鏡。|ˋɛvrɪˏwɛr
advise|動詞|建議|The doctor advised me to rest.|醫生建議我休息。|ədˋvaɪz
household|名詞|家庭、一戶|Every household has a trash bin.|每戶人家都有一個垃圾桶。|ˋhaʊsˏhold
acknowledge|動詞|承認|He acknowledged that he was wrong.|他承認自己錯了。|əkˋnɑlɪdʒ
reward|名詞|獎勵、報酬；（動詞）獎勵|I bought myself a cake as a reward.|我買了一個蛋糕獎勵自己。|rɪˋwɔrd
east|名詞|東方、東邊|The sun rises in the east.|太陽從東邊升起。|ist
hat|名詞|帽子|Wear a hat, it's sunny outside.|戴頂帽子吧，外面太陽很大。|hæt
academic|形容詞|學術的、學業的|The academic year starts in September.|學年從九月開始。|ˏækəˋdɛmɪk
voter|名詞|選民|Many young voters support her.|許多年輕選民支持她。|ˋvotɚ
meanwhile|副詞|同時、在這段時間|I'll cook. Meanwhile, you can set the table.|我來煮飯，這段時間你可以擺碗筷。|ˋminˏwaɪl
furthermore|副詞|此外、而且|The room is small. Furthermore, it is expensive.|房間很小，而且很貴。|ˋfɝðɚˏmɔr
accuse|動詞|指控|She accused him of lying.|她指控他說謊。|əˋkjuz
scientific|形容詞|科學的|There is no scientific proof of this.|這件事沒有科學證據。|ˏsaɪənˋtɪfɪk
wage|名詞|工資|The minimum wage will go up next year.|最低工資明年會調漲。|wedʒ
absence|名詞|缺席、不在|Nobody noticed my absence.|沒有人注意到我不在。|ˋæbsəns
construct|動詞|建造|They plan to construct a new bridge.|他們計畫建造一座新的橋。|kənˋstrʌkt
remark|名詞|評論、言論|His remark made everyone uncomfortable.|他的話讓大家都不自在。|rɪˋmɑrk
medicine|名詞|藥；醫學|Take this medicine after meals.|這個藥飯後吃。|ˋmɛdəsən
professor|名詞|教授|My professor is very kind.|我的教授人很好。|prəˋfɛsɚ
rare|形容詞|罕見的|It is rare to see snow here.|這裡很少看到雪。|rɛr
intention|名詞|意圖、打算|I have no intention of leaving.|我沒有打算離開。|ɪnˋtɛnʃən
dozen|名詞|一打（十二個）|I bought a dozen eggs.|我買了一打雞蛋。|ˋdʌzən
settlement|名詞|和解；聚落|They reached a settlement out of court.|他們在庭外達成和解。|ˋsɛtəlmənt
gap|名詞|間隙、差距|There is a gap between the two desks.|兩張桌子中間有個空隙。|gæp
widely|副詞|廣泛地|English is widely spoken here.|這裡很多人說英文。|ˋwaɪdlɪ
minimum|名詞|最低限度；（形容詞）最低的|You need a minimum of three people.|你至少需要三個人。|ˋmɪnəməm
northern|形容詞|北方的|They live in northern Italy.|他們住在義大利北部。|ˋnɔrðɚn
estate|名詞|地產；（real estate）房地產|He works in real estate.|他從事房地產工作。|ɪˋstet
equally|副詞|同樣地、平均地|Both answers are equally good.|兩個答案一樣好。|ˋikwəlɪ
expose|動詞|暴露、使接觸|Don't expose your skin to strong sun.|不要讓皮膚曝曬在強烈陽光下。|ɪkˋspoz
alive|形容詞|活著的|Is the fish still alive?|那條魚還活著嗎？|əˋlaɪv
shut|動詞|關上|Please shut the door.|請關門。|ʃʌt
victory|名詞|勝利|It was an easy victory for our team.|我們隊贏得很輕鬆。|ˋvɪktərɪ
resolve|動詞|解決|We need to resolve this issue today.|我們今天需要解決這個問題。|rɪˋzɑlv
critic|名詞|評論家|The critics loved the film.|影評人很喜歡這部電影。|ˋkrɪtɪk
variable|形容詞|多變的；（名詞）變數|The weather here is very variable.|這裡的天氣很多變。|ˋvɛrɪəbəl
enormous|形容詞|巨大的|They live in an enormous house.|他們住在一間巨大的房子。|ɪˋnɔrməs
sweet|形容詞|甜的；貼心的|This cake is too sweet for me.|這個蛋糕對我來說太甜了。|swit
permanent|形容詞|永久的|I'm looking for a permanent job.|我在找長期的工作。|ˋpɝmənənt
emotion|名詞|情緒|He rarely shows his emotions.|他很少表露情緒。|ɪˋmoʃən
pursue|動詞|追求|She wants to pursue a music career.|她想追求音樂事業。|pɚˋsu
tall|形容詞|高的|How tall are you?|你多高？|tɔl
urge|動詞|力勸|I urge you to see a doctor.|我勸你去看醫生。|ɝdʒ
enemy|名詞|敵人|He was once my enemy.|他曾經是我的敵人。|ˋɛnəmɪ
appoint|動詞|任命|They will appoint a new manager soon.|他們很快會任命新經理。|əˋpɔɪnt
milk|名詞|牛奶|Do you take milk in your coffee?|你的咖啡要加牛奶嗎？|mɪlk
talent|名詞|才能|She has a talent for music.|她有音樂天分。|ˋtælənt
smell|動詞|聞、聞起來；（名詞）氣味|Something smells good in the kitchen.|廚房裡有東西聞起來好香。|smɛl
prior|形容詞|先前的|No prior experience is needed.|不需要先前的經驗。|ˋpraɪɚ
priority|名詞|優先事項|My family is my top priority.|家人是我的第一優先。|praɪˋɔrətɪ
online|副詞|在網路上|I buy most things online.|我大多在網路上買東西。|ˋɑnˏlaɪn
phrase|名詞|片語、說法|I learned a new phrase today.|我今天學了一個新片語。|frez
pilot|名詞|飛行員|My uncle is a pilot.|我叔叔是飛行員。|ˋpaɪlət
stable|形容詞|穩定的|I need a stable job.|我需要穩定的工作。|ˋstebəl
merely|副詞|僅僅、只是|It was merely a suggestion.|那只是個建議。|ˋmɪrlɪ
resolution|名詞|決心；解析度|My New Year's resolution is to exercise more.|我的新年新希望是多運動。|ˏrɛzəˋluʃən
communicate|動詞|溝通|We communicate by email.|我們用電子郵件溝通。|kəˋmjunəˏket
injury|名詞|受傷|He missed the game because of an injury.|他因傷缺席比賽。|ˋɪndʒərɪ
vast|形容詞|廣大的|The desert is vast and empty.|沙漠廣大而空曠。|væst
exhibition|名詞|展覽|There is a photo exhibition downtown.|市中心有個攝影展。|ˏɛksəˋbɪʃən
producer|名詞|製作人；生產者|The producer chose a new actor.|製作人選了一位新演員。|prəˋdusɚ
regional|形容詞|地區的|This is a regional dish.|這是地方料理。|ˋridʒənəl
immediate|形容詞|立即的|We need an immediate answer.|我們需要立即的答覆。|ɪˋmidɪɪt
incident|名詞|事件|The incident happened last night.|事件發生在昨晚。|ˋɪnsədənt
childhood|名詞|童年|I had a happy childhood.|我有快樂的童年。|ˋtʃaɪldˏhʊd
draft|名詞|草稿|This is only the first draft.|這只是初稿。|dræft
slip|動詞|滑倒|Be careful not to slip on the ice.|小心別在冰上滑倒。|slɪp
accompany|動詞|陪伴|I will accompany you to the hospital.|我會陪你去醫院。|əˋkʌmpənɪ
politician|名詞|政治人物|I don't trust that politician.|我不信任那位政治人物。|ˏpɑləˋtɪʃən
angry|形容詞|生氣的|Are you angry with me?|你在生我的氣嗎？|ˋæŋgrɪ
knock|動詞|敲|Please knock before you come in.|進來前請先敲門。|nɑk
seed|名詞|種子|We planted the seeds in April.|我們在四月播種。|sid
salary|名詞|薪水|The salary is not very high.|薪水不太高。|ˋsælərɪ
illustrate|動詞|說明；畫插圖|Let me illustrate my point with an example.|讓我舉例說明我的重點。|ˋɪləˏstret
imply|動詞|暗示|I didn't mean to imply that.|我沒有暗示那個意思。|ɪmˋplaɪ
breakfast|名詞|早餐|I had toast for breakfast.|我早餐吃了吐司。|ˋbrɛkfəst
temporary|形容詞|暫時的|This is only a temporary job.|這只是暫時的工作。|ˋtɛmpəˏrɛrɪ
liberal|形容詞|開明的、自由派的|My parents are quite liberal.|我爸媽相當開明。|ˋlɪbərəl
lake|名詞|湖|The hotel is next to a lake.|飯店在湖邊。|lek
qualify|動詞|有資格|Do I qualify for a discount?|我有資格享有折扣嗎？|ˋkwɑləˏfaɪ
competitive|形容詞|競爭的、有競爭力的|It is a very competitive market.|這是競爭很激烈的市場。|kəmˋpɛtətɪv
truly|副詞|真正地|I am truly sorry.|我真的很抱歉。|ˋtrulɪ
hi|感嘆詞|嗨|Hi, how are you?|嗨，你好嗎？|haɪ
yellow|形容詞|黃色的|She has a yellow raincoat.|她有一件黃色雨衣。|ˋjɛlo
habit|名詞|習慣|Biting your nails is a bad habit.|咬指甲是壞習慣。|ˋhæbɪt
disk|名詞|磁碟、圓盤|The disk is almost full.|磁碟快滿了。|dɪsk
core|名詞|核心|This is the core of the problem.|這是問題的核心。|kɔr
emotional|形容詞|情緒的、感人的|It was an emotional moment.|那是個感人的時刻。|ɪˋmoʃənəl
aircraft|名詞|飛機、飛行器|The aircraft landed on time.|飛機準時降落。|ˋɛrˏkræft
self|名詞|自己、自我|He is not his usual self today.|他今天跟平常不太一樣。|sɛlf
metal|名詞|金屬|The door is made of metal.|這扇門是金屬做的。|ˋmɛtəl
existence|名詞|存在|I didn't know of its existence.|我不知道它的存在。|ɪgˋzɪstəns
bone|名詞|骨頭|The dog is chewing on a bone.|狗正在啃骨頭。|bon
panel|名詞|面板；專家小組|The control panel is on the wall.|控制面板在牆上。|ˋpænəl
prime|形容詞|主要的、最好的|The prime minister will speak tonight.|首相今晚會發表談話。|praɪm
appointment|名詞|預約|I have a dentist appointment at three.|我三點約了牙醫。|əˋpɔɪntmənt
emphasize|動詞|強調|I want to emphasize this point.|我想強調這一點。|ˋɛmfəˏsaɪz
maximum|形容詞|最大的；（名詞）最大量|What is the maximum speed?|最高速度是多少？|ˋmæksəməm
effectively|副詞|有效地|We need to use our time effectively.|我們需要有效運用時間。|ɪˋfɛktɪvlɪ
elsewhere|副詞|在別處|Let's look elsewhere.|我們去別的地方找吧。|ˋɛlsˏwɛr
bother|動詞|打擾；費心|Sorry to bother you.|抱歉打擾你。|ˋbɑðɚ
initiative|名詞|主動性；新措施|She took the initiative and called first.|她採取主動，先打了電話。|ɪˋnɪʃətɪv
sharp|形容詞|銳利的；急遽的|Be careful, the knife is sharp.|小心，刀子很利。|ʃɑrp
diet|名詞|飲食；節食|I'm on a diet.|我正在節食。|ˋdaɪət
motion|名詞|動作、移動|Do not stand up while the bus is in motion.|公車行駛時請勿站起來。|ˋmoʃən
gray|形容詞|灰色的|He has gray hair.|他有一頭灰髮。|gre
plastic|名詞|塑膠|Please don't use plastic bags.|請不要使用塑膠袋。|ˋplæstɪk
complicate|動詞|使複雜|Don't complicate things.|不要把事情弄複雜。|ˋkɑmpləˏket
discipline|名詞|紀律|Learning a language takes discipline.|學語言需要自律。|ˋdɪsəplɪn
disappoint|動詞|使失望|I don't want to disappoint you.|我不想讓你失望。|ˏdɪsəˋpɔɪnt
boss|名詞|老闆、主管|My boss is on vacation.|我的主管在休假。|bɔs
assumption|名詞|假設|Your assumption was wrong.|你的假設是錯的。|əˋsʌmpʃən
freeze|動詞|結冰、冷凍|You can freeze the rest of the soup.|剩下的湯可以冷凍起來。|friz
extreme|形容詞|極端的|We had extreme heat last summer.|去年夏天極度炎熱。|ɪkˋstrim
passage|名詞|段落；通道|Read this passage and answer the questions.|讀這段文章，然後回答問題。|ˋpæsɪdʒ
reputation|名詞|名聲|The restaurant has a good reputation.|這家餐廳名聲很好。|ˏrɛpjəˋteʃən
forth|副詞|向前；（back and forth）來回|He walked back and forth.|他來回走動。|fɔrθ
negotiation|名詞|談判|The negotiations lasted three days.|談判持續了三天。|nɪˏgoʃɪˋeʃən
mechanism|名詞|機制、裝置|The lock has a simple mechanism.|這個鎖的構造很簡單。|ˋmɛkəˏnɪzəm
coat|名詞|外套|Put on your coat. It's cold.|穿上外套，外面很冷。|kot
democracy|名詞|民主|Voting is important in a democracy.|在民主社會中，投票很重要。|dɪˋmɑkrəsɪ
pocket|名詞|口袋|My keys are in my pocket.|我的鑰匙在口袋裡。|ˋpɑkɪt
lucky|形容詞|幸運的|You are so lucky!|你真幸運！|ˋlʌkɪ
crash|動詞|撞毀；當機|My computer crashed again.|我的電腦又當機了。|kræʃ
observation|名詞|觀察|The nurse kept him under observation.|護理師讓他留院觀察。|ˏɑbzɚˋveʃən
meat|名詞|肉|I don't eat meat.|我不吃肉。|mit
concentration|名詞|專注力；濃度|Driving requires concentration.|開車需要專注。|ˏkɑnsənˋtreʃən
implication|名詞|影響、含意|Think about the implications of your decision.|想想你的決定會帶來什麼影響。|ˏɪmpləˋkeʃən
deserve|動詞|值得、應得|You deserve a rest.|你應該好好休息。|dɪˋzɝv
unusual|形容詞|不尋常的|She has an unusual name.|她的名字很特別。|ʌnˋjuʒuəl
defend|動詞|保護、辯護|He tried to defend his decision.|他試著為自己的決定辯護。|dɪˋfɛnd
classic|形容詞|經典的；（名詞）經典|This is a classic movie.|這是一部經典電影。|ˋklæsɪk
king|名詞|國王|The king lived in this castle.|國王曾住在這座城堡。|kɪŋ
interaction|名詞|互動|I enjoy the interaction with customers.|我喜歡和顧客互動。|ˏɪntɚˋækʃən
repair|動詞|修理|How much will it cost to repair this?|修理這個要多少錢？|rɪˋpɛr
collapse|動詞|倒塌、累倒|The old bridge collapsed in the storm.|那座舊橋在暴風雨中倒塌。|kəˋlæps
borrow|動詞|借入|Can I borrow your pen?|我可以借你的筆嗎？|ˋbɑro
fundamental|形容詞|基本的、根本的|Sleep is a fundamental need.|睡眠是基本的需求。|ˏfʌndəˋmɛntəl
dish|名詞|盤子；菜餚|This is my favorite dish.|這是我最喜歡的一道菜。|dɪʃ
abroad|副詞|在國外|Have you ever lived abroad?|你住過國外嗎？|əˋbrɔd
soul|名詞|靈魂|Music is good for the soul.|音樂對心靈有益。|sol
capable|形容詞|有能力的|She is a very capable nurse.|她是很能幹的護理師。|ˋkepəbəl
defeat|動詞|打敗；（名詞）失敗|They defeated the best team in the country.|他們打敗了全國最強的隊伍。|dɪˋfit
presidential|形容詞|總統的|The presidential election is in January.|總統大選在一月。|ˏprɛzəˋdɛnʃəl
perfectly|副詞|完美地、完全地|The shoes fit perfectly.|這雙鞋非常合腳。|ˋpɝfɪktlɪ
enhance|動詞|增進、提升|A little salt will enhance the flavor.|一點鹽可以提味。|ɪnˋhæns
proud|形容詞|驕傲的|I'm so proud of you.|我真為你感到驕傲。|praʊd
emergency|名詞|緊急情況|Call this number in an emergency.|緊急情況請打這支電話。|ɪˋmɝdʒənsɪ
educational|形容詞|教育的|This is a fun educational game.|這是好玩的教育遊戲。|ˏɛdʒʊˋkeʃənəl
distinguish|動詞|分辨|I can't distinguish the twins.|我分不出那對雙胞胎。|dɪˋstɪŋgwɪʃ
substantial|形容詞|大量的、可觀的|He earns a substantial salary.|他的薪水相當可觀。|səbˋstænʃəl
nearby|形容詞|附近的；（副詞）在附近|We had lunch at a nearby restaurant.|我們在附近的餐廳吃了午餐。|ˋnɪrˏbaɪ
manufacturer|名詞|製造商|Please contact the manufacturer.|請聯絡製造商。|ˏmænjəˋfæktʃərɚ
slide|動詞|滑動；（名詞）投影片|The door slides open.|這扇門是滑開的。|slaɪd
valuable|形容詞|貴重的、有價值的|Keep valuable things in the safe.|貴重物品請放在保險箱。|ˋvæljəbəl
personally|副詞|就個人而言；親自|Personally, I prefer the blue one.|就我個人來說，我比較喜歡藍色的。|ˋpɝsənəlɪ
breast|名詞|胸部、乳房|I cooked chicken breast for lunch.|我午餐煮了雞胸肉。|brɛst
cope|動詞|應付（cope with）|How do you cope with stress?|你如何應付壓力？|kop
approximately|副詞|大約|The flight takes approximately two hours.|飛行時間大約兩小時。|əˋprɑksəmɪtlɪ
accommodation|名詞|住宿|The price includes accommodation.|價格包含住宿。|əˏkɑməˋdeʃən
highlight|名詞|最精彩的部分；（動詞）強調|The highlight of the trip was the food.|這趟旅行的亮點是美食。|ˋhaɪˏlaɪt
reporter|名詞|記者|A reporter asked him some questions.|記者問了他一些問題。|rɪˋpɔrtɚ
climate|名詞|氣候|The climate here is mild.|這裡的氣候溫和。|ˋklaɪmɪt
shirt|名詞|襯衫|This shirt needs ironing.|這件襯衫需要燙。|ʃɝt
exception|名詞|例外|I can make an exception this time.|這次我可以破例。|ɪkˋsɛpʃən
corporation|名詞|大公司、企業|She works for a large corporation.|她在一家大企業上班。|ˏkɔrpəˋreʃən
chip|名詞|洋芋片；晶片|Don't eat the whole bag of chips.|別把整包洋芋片吃完。|tʃɪp
winner|名詞|贏家|The winner gets a free trip.|優勝者可獲得免費旅行。|ˋwɪnɚ
encounter|動詞|遇到（困難等）|Did you encounter any problems?|你有遇到任何問題嗎？|ɪnˋkaʊntɚ
brown|形容詞|棕色的|He has brown eyes.|他有棕色的眼睛。|braʊn
breathe|動詞|呼吸|Breathe in slowly.|慢慢吸氣。|brið
excuse|動詞|原諒；（名詞）藉口|Excuse me, where is the exit?|不好意思，請問出口在哪裡？|ɪkˋskjuz
partly|副詞|部分地|It was partly my fault.|這有一部分是我的錯。|ˋpɑrtlɪ
tennis|名詞|網球|Do you play tennis?|你打網球嗎？|ˋtɛnɪs
urban|形容詞|都市的|Urban life can be stressful.|都市生活可能壓力很大。|ˋɝbən
confuse|動詞|使困惑、搞混|These rules always confuse me.|這些規則總是讓我搞混。|kənˋfjuz
southern|形容詞|南方的|I grew up in southern Taiwan.|我在台灣南部長大。|ˋsʌðɚn
output|名詞|產量、輸出|The factory doubled its output.|這家工廠的產量加倍了。|ˋaʊtˏpʊt
beauty|名詞|美、美麗|The beauty of the lake surprised us.|湖的美讓我們很驚訝。|ˋbjutɪ
massive|形容詞|巨大的|A massive tree fell on the road.|一棵巨大的樹倒在路上。|ˋmæsɪv
install|動詞|安裝|Can you help me install this app?|你可以幫我安裝這個應用程式嗎？|ɪnˋstɔl
calculate|動詞|計算|Let me calculate the total.|讓我算一下總數。|ˋkælkjəˏlet
mouse|名詞|老鼠；滑鼠|There is a mouse in the kitchen.|廚房裡有一隻老鼠。|maʊs
mathematics|名詞|數學|He teaches mathematics at a high school.|他在高中教數學。|ˏmæθəˋmætɪks
upper|形容詞|上面的|My office is on the upper floor.|我的辦公室在樓上。|ˋʌpɚ
creation|名詞|創造、作品|The creation of new jobs is important.|創造新的工作機會很重要。|krɪˋeʃən
occupy|動詞|占據、使用|Books occupy most of my desk.|書占據了我大半張書桌。|ˋɑkjəˏpaɪ
outline|名詞|大綱；輪廓|Write an outline before you start.|開始寫之前先列大綱。|ˋaʊtˏlaɪn
sufficient|形容詞|足夠的|We have sufficient food for three days.|我們有足夠三天吃的食物。|səˋfɪʃənt
update|動詞|更新；（名詞）最新消息|Please update your phone number.|請更新你的電話號碼。|ʌpˋdet
luck|名詞|運氣|Good luck with your interview!|祝你面試順利！|lʌk
preserve|動詞|保存、保護|We must preserve these old buildings.|我們必須保存這些老建築。|prɪˋzɝv
split|動詞|分開、平分|Let's split the bill.|我們平分帳單吧。|splɪt
swing|動詞|擺動；（名詞）鞦韆|Swing your arms as you walk.|走路時擺動手臂。|swɪŋ
illness|名詞|疾病|She is recovering from a long illness.|她久病後正在康復。|ˋɪlnɪs
journalist|名詞|記者|The journalist wrote about the war.|那位記者寫了關於戰爭的報導。|ˋdʒɝnəlɪst
sudden|形容詞|突然的|There was a sudden noise.|突然有個聲響。|ˋsʌdən
advertisement|名詞|廣告|I saw your advertisement online.|我在網路上看到你們的廣告。|ˏædvɚˋtaɪzmənt
consistent|形容詞|一致的、持續穩定的|You need to be consistent with practice.|你需要持續練習。|kənˋsɪstənt
originally|副詞|原本|I'm originally from Tainan.|我原本是台南人。|əˋrɪdʒənəlɪ
aside|副詞|在旁邊、撥出|I set aside some money every month.|我每個月都存下一些錢。|əˋsaɪd
comfort|名詞|舒適；安慰|I choose shoes for comfort.|我選鞋子看舒適度。|ˋkʌmfɚt
secondly|副詞|其次|Secondly, it is too expensive.|其次，它太貴了。|ˋsɛkəndlɪ
severe|形容詞|嚴重的|He has a severe headache.|他頭痛得很厲害。|səˋvɪr
gene|名詞|基因|Scientists found a gene for red hair.|科學家發現了一個與紅髮有關的基因。|dʒin
prospect|名詞|前景、可能性|The job has good prospects.|這份工作前景不錯。|ˋprɑspɛkt
snow|名詞|雪；（動詞）下雪|The children are playing in the snow.|孩子們在雪中玩耍。|sno
plot|名詞|情節|The plot of the movie was confusing.|電影的情節很難懂。|plɑt
neck|名詞|脖子|My neck is stiff this morning.|我今天早上脖子很僵硬。|nɛk
criteria|名詞|標準、條件|What are the criteria for the prize?|得獎的標準是什麼？|kraɪˋtɪrɪə
primarily|副詞|主要地|This room is primarily for guests.|這個房間主要是給客人用的。|praɪˋmɛrəlɪ
integrate|動詞|整合|We want to integrate the two systems.|我們想整合這兩個系統。|ˋɪntəˏgret
criticism|名詞|批評|He doesn't take criticism well.|他不太能接受批評。|ˋkrɪtɪˏsɪzəm
convention|名詞|大會；慣例|The convention is held every year.|這個大會每年舉行。|kənˋvɛnʃən
bet|動詞|打賭|I bet you can't do it.|我打賭你做不到。|bɛt
retain|動詞|保留|Please retain your receipt.|請保留你的收據。|rɪˋten
sequence|名詞|順序|Put the pictures in the right sequence.|把圖片按正確的順序排好。|ˋsikwəns
plain|形容詞|簡單樸素的；原味的|I'd like plain yogurt, please.|我要原味優格。|plen
volunteer|名詞|志工；（動詞）自願|She is a volunteer at the hospital.|她是醫院的志工。|ˏvɑlənˋtɪr
rural|形容詞|鄉村的|They moved to a rural area.|他們搬到鄉下地區。|ˋrʊrəl
calm|形容詞|冷靜的、平靜的|Try to stay calm.|試著保持冷靜。|kɑm
abandon|動詞|拋棄、放棄|They had to abandon the car in the snow.|他們不得不把車丟在雪地裡。|əˋbændən
examination|名詞|檢查；考試|The doctor gave him a full examination.|醫生為他做了全身檢查。|ɪgˏzæməˋneʃən
silence|名詞|安靜、沉默|We sat in silence.|我們沉默地坐著。|ˋsaɪləns
rapidly|副詞|快速地|The city is growing rapidly.|這個城市正快速發展。|ˋræpɪdlɪ
efficient|形容詞|有效率的|This machine is very efficient.|這台機器很有效率。|ɪˋfɪʃənt
revolution|名詞|革命|The internet started a revolution in business.|網路在商業界引發了一場革命。|ˏrɛvəˋluʃən
delight|名詞|高興|The children laughed with delight.|孩子們開心地笑了。|dɪˋlaɪt
spell|動詞|拼字|Can you spell your last name?|你可以拼出你的姓嗎？|spɛl
premise|名詞|前提；（premises）場所|His premise was wrong from the start.|他的前提一開始就錯了。|ˋprɛmɪs
lean|動詞|傾斜、靠|Don't lean on the door.|不要靠在門上。|lin
dramatic|形容詞|戲劇性的、劇烈的|There was a dramatic change in the weather.|天氣有劇烈的變化。|drəˋmætɪk
differ|動詞|不同|Our opinions differ on this.|我們對這件事意見不同。|ˋdɪfɚ
grateful|形容詞|感激的|I'm grateful for your support.|我很感謝你的支持。|ˋgretfəl
protein|名詞|蛋白質|Eggs are a good source of protein.|蛋是很好的蛋白質來源。|ˋprotɪɪn
bike|名詞|腳踏車|I ride my bike to work.|我騎腳踏車上班。|baɪk
distribute|動詞|分發|Volunteers will distribute the food.|志工會分發食物。|dɪˋstrɪbjut
intellectual|形容詞|智力的、知識的|Chess is an intellectual game.|西洋棋是動腦的遊戲。|ˏɪntəˋlɛktʃuəl
derive|動詞|源自（derive from）；得到|Many English words derive from Latin.|很多英文字源自拉丁文。|dɪˋraɪv
crucial|形容詞|非常重要的|Your support is crucial to us.|你的支持對我們非常重要。|ˋkruʃəl
unemployment|名詞|失業|Unemployment is falling this year.|今年失業率正在下降。|ˏʌnɪmˋplɔɪmənt
wheel|名詞|輪子；方向盤|One wheel of my suitcase is broken.|我行李箱的一個輪子壞了。|wil
crop|名詞|農作物|Rice is the main crop here.|稻米是這裡的主要作物。|krɑp
minority|名詞|少數|Only a minority of people disagreed.|只有少數人不同意。|məˋnɔrətɪ
origin|名詞|起源|What is the origin of this word?|這個字的起源是什麼？|ˋɔrɪdʒɪn
interpretation|名詞|解釋、詮釋|That is only one interpretation.|那只是其中一種解釋。|ɪnˏtɝprɪˋteʃən
gentleman|名詞|紳士、先生|This gentleman needs some help.|這位先生需要幫忙。|ˋdʒɛntəlmən
drama|名詞|戲劇|I love Korean drama.|我愛看韓劇。|ˋdrɑmə
landscape|名詞|風景|The landscape here is beautiful.|這裡的風景很美。|ˋlændˏskep
educate|動詞|教育|We need to educate people about health.|我們需要教大家健康知識。|ˋɛdʒʊˏket
toy|名詞|玩具|This toy needs two batteries.|這個玩具需要兩顆電池。|tɔɪ
fault|名詞|過錯|It's not your fault.|這不是你的錯。|fɔlt
exhibit|動詞|展出；（名詞）展覽品|The museum will exhibit his paintings.|博物館將展出他的畫作。|ɪgˋzɪbɪt
minor|形容詞|輕微的、次要的|It's only a minor injury.|只是輕傷而已。|ˋmaɪnɚ
hunt|動詞|打獵；尋找|Lions hunt at night.|獅子在夜間獵食。|hʌnt
storm|名詞|暴風雨|A big storm is coming.|有個大風暴要來了。|stɔrm
thick|形容詞|厚的、濃的|This book is very thick.|這本書很厚。|θɪk
achievement|名詞|成就|Finishing the race was a great achievement.|跑完比賽是很大的成就。|əˋtʃivmənt
negotiate|動詞|談判、協商|You can negotiate the price.|你可以議價。|nɪˋgoʃɪˏet
dominate|動詞|主導、支配|One company dominates the market.|一家公司獨占了市場。|ˋdɑməˏnet
supplier|名詞|供應商|We need to find a new supplier.|我們需要找新的供應商。|səˋplaɪɚ
prize|名詞|獎品、獎|She won first prize.|她得了第一名。|praɪz
typically|副詞|通常|I typically work until six.|我通常工作到六點。|ˋtɪpɪklɪ
peer|名詞|同儕|It's hard to resist peer pressure.|同儕壓力很難抗拒。|pɪr
pension|名詞|退休金|My father lives on his pension.|我爸爸靠退休金生活。|ˋpɛnʃən
wing|名詞|翅膀；機翼|The bird hurt its wing.|這隻鳥的翅膀受傷了。|wɪŋ
acquisition|名詞|獲得；收購|The acquisition cost the company millions.|這次收購花了公司數百萬元。|ˏækwəˋzɪʃən
laughter|名詞|笑聲|I heard laughter from the next room.|我聽到隔壁房間傳來笑聲。|ˋlæftɚ
deeply|副詞|深深地|I'm deeply sorry for the mistake.|我為這個錯誤深感抱歉。|ˋdiplɪ
recognition|名詞|認可；辨識|She deserves recognition for her work.|她的工作值得肯定。|ˏrɛkəgˋnɪʃən
electricity|名詞|電|The electricity went off during the storm.|暴風雨時停電了。|ɪlɛkˋtrɪsətɪ
assistance|名詞|協助|Do you need any assistance?|你需要任何協助嗎？|əˋsɪstəns
roof|名詞|屋頂|The roof is leaking.|屋頂在漏水。|ruf
retirement|名詞|退休|He is saving for his retirement.|他正在為退休存錢。|rɪˋtaɪɚmənt
respectively|副詞|分別地|Amy and Ben are six and nine, respectively.|艾咪和班分別是六歲和九歲。|rɪˋspɛktɪvlɪ
variation|名詞|變化、差異|There is little variation in the price.|價格沒什麼變化。|ˏvɛrɪˋeʃən
ultimately|副詞|最終|Ultimately, the decision is yours.|最終還是由你決定。|ˋʌltəmɪtlɪ
proof|名詞|證明|Do you have proof of payment?|你有付款證明嗎？|pruf
soil|名詞|土壤|The soil here is good for vegetables.|這裡的土壤適合種菜。|sɔɪl
smart|形容詞|聰明的|She is a smart student.|她是個聰明的學生。|smɑrt
layer|名詞|層|The cake has three layers.|這個蛋糕有三層。|ˋleɚ
upset|形容詞|難過的、不高興的|Why are you so upset?|你為什麼這麼難過？|ʌpˋsɛt
tooth|名詞|牙齒|I have a sore tooth.|我有一顆牙齒很痛。|tuθ
representation|名詞|代表、呈現|The painting is a representation of city life.|這幅畫呈現了城市生活。|ˏrɛprɪzɛnˋteʃən
preparation|名詞|準備|The meal needs very little preparation.|這道餐點幾乎不需要準備。|ˏprɛpəˋreʃən
dispute|名詞|爭執、糾紛|They had a dispute over money.|他們因為錢起了糾紛。|dɪˋspjut
agenda|名詞|議程|What is on the agenda today?|今天的議程有什麼？|əˋdʒɛndə
emphasis|名詞|強調、重點|The school puts emphasis on reading.|這所學校重視閱讀。|ˋɛmfəsɪs
edition|名詞|版本（書）|This is the second edition of the book.|這是這本書的第二版。|əˋdɪʃən
silver|名詞|銀；（形容詞）銀色的|She likes silver more than gold.|比起黃金，她更喜歡銀飾。|ˋsɪlvɚ
entertainment|名詞|娛樂|There is live entertainment every night.|每晚都有現場表演。|ˏɛntɚˋtenmənt
honest|形容詞|誠實的|To be honest, I don't like it.|老實說，我不喜歡。|ˋɑnɪst
undertake|動詞|承擔、著手做|We will undertake a study next year.|我們明年將著手一項研究。|ˏʌndɚˋtek
retail|名詞|零售|I have worked in retail for ten years.|我在零售業工作十年了。|ˋritel
wire|名詞|電線、金屬線|Don't touch that wire.|別碰那條電線。|waɪr
unlikely|形容詞|不太可能的|It is unlikely to rain today.|今天不太可能下雨。|ʌnˋlaɪklɪ
gay|形容詞|同性戀的|His brother is gay.|他弟弟是同志。|ge
publication|名詞|出版（物）|The book is ready for publication.|這本書準備好要出版了。|ˏpʌblɪˋkeʃən
slight|形容詞|輕微的|I have a slight headache.|我有點頭痛。|slaɪt
unknown|形容詞|未知的|The cause of the fire is unknown.|火災的原因不明。|ʌnˋnon
framework|名詞|架構|We need a clear framework for the project.|這個專案需要清楚的架構。|ˋfremˏwɝk
zone|名詞|區域|This is a no smoking zone.|這裡是禁菸區。|zon
restrict|動詞|限制|I try to restrict my sugar intake.|我盡量限制糖分攝取。|rɪˋstrɪkt
trace|名詞|蹤跡；（動詞）追蹤|He left without a trace.|他消失得無影無蹤。|tres
inch|名詞|英寸|The screen is thirteen inches wide.|螢幕寬十三英寸。|ɪntʃ
equivalent|形容詞|相等的|One mile is equivalent to 1.6 kilometers.|一英里等於 1.6 公里。|ɪˋkwɪvələnt
solid|形容詞|固體的；堅固的|The table is made of solid wood.|這張桌子是實木做的。|ˋsɑlɪd
enterprise|名詞|企業|She runs a small enterprise.|她經營一家小企業。|ˋɛntɚˏpraɪz
elderly|形容詞|年長的|Please give this seat to elderly people.|請把這個座位讓給年長者。|ˋɛldɚlɪ
owe|動詞|欠|I owe you ten dollars.|我欠你十美元。|o
governor|名詞|州長|The governor visited our town.|州長來訪我們的小鎮。|ˋgʌvɚnɚ
uniform|名詞|制服|Do you wear a uniform at school?|你在學校要穿制服嗎？|ˋjunəˏfɔrm
port|名詞|港口|The ship arrived at the port.|船抵達了港口。|pɔrt
pitch|動詞|投（球）；（名詞）音高|He can pitch the ball very fast.|他能投出很快的球。|pɪtʃ
arrival|名詞|抵達|Call me on your arrival.|你抵達時打電話給我。|əˋraɪvəl
contemporary|形容詞|當代的|I like contemporary art.|我喜歡當代藝術。|kənˋtɛmpəˏrɛrɪ
gate|名詞|大門；登機門|Our flight leaves from gate five.|我們的班機從五號登機門出發。|get
ease|名詞|容易；（動詞）減輕|She passed the exam with ease.|她輕鬆通過了考試。|iz
beer|名詞|啤酒|Would you like a cold beer?|你想來杯冰啤酒嗎？|bɪr
specialist|名詞|專科醫生、專家|You need to see a specialist.|你需要看專科醫生。|ˋspɛʃəlɪst
assure|動詞|向…保證|I assure you that it is safe.|我向你保證這很安全。|əˋʃʊr
profile|名詞|個人檔案|I updated my profile picture.|我更新了大頭貼照。|ˋprofaɪl
mood|名詞|心情|She is in a good mood today.|她今天心情很好。|mud
episode|名詞|（影集）一集|Did you watch the last episode?|你看了最後一集嗎？|ˋɛpəˏsod
crack|名詞|裂縫；（動詞）裂開|There is a crack in the window.|窗戶上有條裂縫。|kræk
numerous|形容詞|許多的|I have been there numerous times.|我去過那裡很多次。|ˋnumərəs
submit|動詞|提交|Please submit your report by Monday.|請在星期一前交報告。|səbˋmɪt
symptom|名詞|症狀|A fever is a common symptom.|發燒是常見的症狀。|ˋsɪmptəm
virtually|副詞|幾乎|The two bags are virtually the same.|這兩個包包幾乎一樣。|ˋvɝtʃuəlɪ
era|名詞|時代|It was the end of an era.|那是一個時代的結束。|ˋɪrə
coverage|名詞|報導；涵蓋範圍|The news coverage was unfair.|這則新聞報導不公平。|ˋkʌvərɪdʒ
tension|名詞|緊張、張力|You could feel the tension in the room.|你能感受到房間裡的緊張氣氛。|ˋtɛnʃən
cable|名詞|電纜、線|I need a longer cable.|我需要長一點的線。|ˋkebəl
sensitive|形容詞|敏感的|She has sensitive skin.|她是敏感性肌膚。|ˋsɛnsətɪv
nervous|形容詞|緊張的|I'm nervous about the interview.|我對面試感到緊張。|ˋnɝvəs
input|名詞|意見；輸入|Thank you for your input.|謝謝你提供意見。|ˋɪnˏpʊt
isolate|動詞|隔離、孤立|The hospital had to isolate the patient.|醫院必須隔離那位病人。|ˋaɪsəˏlet
prisoner|名詞|囚犯|The prisoner escaped last night.|那名囚犯昨晚逃走了。|ˋprɪzənɚ
eliminate|動詞|消除|You can't eliminate every risk.|你無法消除所有風險。|ɪˋlɪməˏnet
tight|形容詞|緊的|These jeans are too tight.|這條牛仔褲太緊了。|taɪt
wet|形容詞|濕的|Your hair is still wet.|你的頭髮還是濕的。|wɛt
secondary|形容詞|次要的；中學的|Price is secondary. Quality comes first.|價格是次要的，品質第一。|ˋsɛkənˏdɛrɪ
welfare|名詞|福祉、福利|We care about the welfare of animals.|我們關心動物的福祉。|ˋwɛlˏfɛr
recruit|動詞|招募|We plan to recruit ten new workers.|我們打算招募十名新員工。|rɪˋkrut
exclude|動詞|排除|The price excludes tax.|這個價格不含稅。|ɪkˋsklud
string|名詞|細繩、線|Tie the box with string.|用繩子把盒子綁起來。|strɪŋ
cloud|名詞|雲|There isn't a cloud in the sky.|天上一朵雲也沒有。|klaʊd
persuade|動詞|說服|I persuaded her to join us.|我說服她加入我們。|pɚˋswed
inspire|動詞|激勵、啟發|Good teachers inspire their students.|好老師能啟發學生。|ɪnˋspaɪr
grand|形容詞|盛大的、宏偉的|The hotel has a grand entrance.|這家飯店的入口很氣派。|grænd
hence|副詞|因此|It is handmade, hence the high price.|它是手工製的，因此價格高。|hɛns
crew|名詞|全體機組人員、團隊|The crew was very friendly.|機組人員很友善。|kru
phenomenon|名詞|現象|This is a natural phenomenon.|這是自然現象。|fəˋnɑməˏnɑn
pupil|名詞|學生（英式）|There are twenty pupils in the class.|這個班有二十名學生。|ˋpjupəl
false|形容詞|錯誤的、假的|Is this statement true or false?|這個敘述是對還是錯？|fɔls
assist|動詞|協助|The staff will assist you.|工作人員會協助您。|əˋsɪst
restore|動詞|恢復、修復|They restored the old church.|他們修復了那座老教堂。|rɪˋstɔr
formula|名詞|公式；配方|Do you remember the formula?|你記得那個公式嗎？|ˋfɔrmjələ
alter|動詞|改變、修改|We had to alter our plans.|我們不得不改變計畫。|ˋɔltɚ
perceive|動詞|認為、察覺|How do others perceive you?|別人怎麼看你？|pɚˋsiv
routine|名詞|例行公事|Reading is part of my morning routine.|閱讀是我早晨例行的事。|ruˋtin
sink|名詞|水槽；（動詞）下沉|The dishes are in the sink.|碗盤在水槽裡。|sɪŋk
stare|動詞|盯著看|It's rude to stare at people.|盯著人看不禮貌。|stɛr
anymore|副詞|（不）再|I don't live there anymore.|我不住那裡了。|ˏɛnɪˋmɔr
hero|名詞|英雄|My father is my hero.|我爸爸是我的英雄。|ˋhɪro
supporter|名詞|支持者|He is a supporter of the local team.|他是當地球隊的支持者。|səˋpɔrtɚ
convert|動詞|轉換|We converted the garage into an office.|我們把車庫改成了辦公室。|kənˋvɝt
steady|形容詞|穩定的|She has a steady job.|她有份穩定的工作。|ˋstɛdɪ
meter|名詞|公尺；計量表|The pool is two meters deep.|泳池有兩公尺深。|ˋmitɚ
truck|名詞|卡車|A truck is blocking the road.|一輛卡車擋住了路。|trʌk
nose|名詞|鼻子|My nose is running.|我在流鼻水。|noz
beside|介系詞|在…旁邊|Come and sit beside me.|來坐我旁邊。|bɪˋsaɪd
sail|動詞|航行|We sailed around the island.|我們繞著島航行。|sel
disaster|名詞|災難|The dinner was a disaster.|那頓晚餐糟透了。|dɪˋzæstɚ
pace|名詞|步調、速度|You can learn at your own pace.|你可以按自己的步調學習。|pes
heavily|副詞|大量地、嚴重地|It rained heavily last night.|昨晚下大雨。|ˋhɛvəlɪ
devote|動詞|奉獻、投入|She devotes her weekends to her children.|她把週末都留給孩子。|dɪˋvot
terrorist|名詞|恐怖分子|The police stopped a terrorist attack.|警方阻止了一起恐怖攻擊。|ˋtɛrərɪst
justify|動詞|證明…有理|How can you justify the cost?|你如何證明這筆費用合理？|ˋdʒʌstəˏfaɪ
vital|形容詞|極重要的|Water is vital for life.|水對生命極為重要。|ˋvaɪtəl
fascinate|動詞|使著迷|Space has always fascinated me.|太空一直讓我著迷。|ˋfæsəˏnet
external|形容詞|外部的|This cream is for external use only.|這種藥膏僅供外用。|ɪkˋstɝnəl
spare|形容詞|備用的；空閒的|Do you have a spare key?|你有備用鑰匙嗎？|spɛr
whenever|連接詞|每當、無論何時|Call me whenever you want.|你隨時都可以打電話給我。|wɛnˋɛvɚ
depression|名詞|憂鬱（症）|Exercise can help with depression.|運動有助於改善憂鬱。|dɪˋprɛʃən
guilty|形容詞|內疚的；有罪的|I feel guilty about lying to her.|我對她說謊，覺得很內疚。|ˋgɪltɪ
underlie|動詞|是…的根本原因|Several problems underlie the delay.|延誤背後有好幾個問題。|ˏʌndɚˋlaɪ
mom|名詞|媽媽|My mom calls me every Sunday.|我媽每週日都打電話給我。|mɑm
distinction|名詞|區別|There is a clear distinction between the two.|這兩者之間有明確的區別。|dɪˋstɪŋkʃən
satisfaction|名詞|滿足、滿意|I get satisfaction from my work.|我從工作中得到滿足。|ˏsætɪsˋfækʃən
incorporate|動詞|納入|We will incorporate your ideas into the plan.|我們會把你的想法納入計畫。|ɪnˋkɔrpəˏret
pour|動詞|倒（液體）|Can you pour me some tea?|可以幫我倒點茶嗎？|pɔr
sweep|動詞|掃|Please sweep the floor.|請掃地。|swip
obligation|名詞|義務|You are under no obligation to buy.|您沒有購買的義務。|ˏɑbləˋgeʃən
sir|名詞|先生（尊稱）|Can I help you, sir?|先生，需要幫忙嗎？|sɝ
evaluate|動詞|評估|We need to evaluate the results.|我們需要評估結果。|ɪˋvæljuˏet
anger|名詞|憤怒|He couldn't hide his anger.|他藏不住怒氣。|ˋæŋgɚ
pub|名詞|酒館|We met at the pub after work.|我們下班後在酒館碰面。|pʌb
perception|名詞|看法、感知|The public perception of the company is good.|大眾對這家公司的看法不錯。|pɚˋsɛpʃən
naturally|副詞|自然地；當然|She is naturally shy.|她天生害羞。|ˋnætʃərəlɪ
currency|名詞|貨幣|Where can I exchange currency?|哪裡可以換外幣？|ˋkɝənsɪ
database|名詞|資料庫|Your name is not in our database.|您的名字不在我們的資料庫中。|ˋdetəˏbes
initially|副詞|起初|Initially, I didn't like the job.|起初我不喜歡這份工作。|ɪˋnɪʃəlɪ
territory|名詞|領土、地盤|The cat is protecting its territory.|那隻貓在保護牠的地盤。|ˋtɛrɪˏtɔrɪ
stream|名詞|小溪；（動詞）串流播放|We crossed a small stream.|我們越過一條小溪。|strim
rarely|副詞|很少|I rarely eat fast food.|我很少吃速食。|ˋrɛrlɪ
height|名詞|高度、身高|What is your height?|你的身高是多少？|haɪt
apparent|形容詞|明顯的|He left for no apparent reason.|他沒有明顯的理由就離開了。|əˋpærənt
western|形容詞|西方的|I like both Chinese and Western food.|中式和西式料理我都喜歡。|ˋwɛstɚn
expansion|名詞|擴張|The company is planning an expansion.|公司正在計畫擴張。|ɪkˋspænʃən
constantly|副詞|不斷地|My phone is constantly ringing.|我的手機一直響。|ˋkɑnstəntlɪ
muscle|名詞|肌肉|I pulled a muscle at the gym.|我在健身房拉傷了肌肉。|ˋmʌsəl
scare|動詞|驚嚇|You scared me!|你嚇到我了！|skɛr
badly|副詞|很糟地；非常|I slept badly last night.|我昨晚睡得很差。|ˋbædlɪ
everyday|形容詞|日常的|These are my everyday shoes.|這是我平常穿的鞋。|ˋɛvrɪˏde
boundary|名詞|界線|The river is the boundary between the two towns.|這條河是兩個城鎮的界線。|ˋbaʊndərɪ
ratio|名詞|比例|The ratio of men to women is equal.|男女比例相等。|ˋreʃɪˏo
essay|名詞|短文、論說文|I have to write an essay for school.|我得寫一篇學校的短文作業。|ˋɛse
scream|動詞|尖叫|Don't scream. It's only a mouse.|別尖叫，只是一隻老鼠。|skrim
withdraw|動詞|提款；撤回|I need to withdraw some money.|我需要領點錢。|wɪðˋdrɔ
pollution|名詞|汙染|Air pollution is bad today.|今天空氣汙染很嚴重。|pəˋluʃən
disorder|名詞|失調、混亂|She has a sleep disorder.|她有睡眠障礙。|dɪsˋɔrdɚ
furniture|名詞|家具|We need some new furniture.|我們需要一些新家具。|ˋfɝnɪtʃɚ
symbol|名詞|象徵、符號|The dove is a symbol of peace.|鴿子是和平的象徵。|ˋsɪmbəl
apartment|名詞|公寓|I live in a small apartment.|我住在一間小公寓。|əˋpɑrtmənt
demonstration|名詞|示範；示威|The chef gave a cooking demonstration.|主廚做了烹飪示範。|ˏdɛmənˋstreʃən
analyst|名詞|分析師|She works as a data analyst.|她是資料分析師。|ˋænəlɪst
platform|名詞|月台；平台|The train leaves from platform two.|火車從第二月台出發。|ˋplætˏfɔrm
steel|名詞|鋼|The bridge is made of steel.|這座橋是鋼造的。|stil
cake|名詞|蛋糕|I made a birthday cake for you.|我為你做了生日蛋糕。|kek
transform|動詞|徹底改變|A coat of paint can transform a room.|刷上油漆能讓房間煥然一新。|trænsˋfɔrm
wound|名詞|傷口|Keep the wound clean and dry.|保持傷口乾淨和乾燥。|wund
restriction|名詞|限制|There are age restrictions for this ride.|這項遊樂設施有年齡限制。|rɪˋstrɪkʃən
foundation|名詞|基礎；基金會|Trust is the foundation of a good marriage.|信任是美滿婚姻的基礎。|faʊnˋdeʃən
designer|名詞|設計師|She is a fashion designer.|她是服裝設計師。|dɪˋzaɪnɚ
strain|名詞|壓力、拉傷|Too much screen time puts strain on your eyes.|螢幕看太久會讓眼睛疲勞。|stren
innovation|名詞|創新|The company is known for innovation.|這家公司以創新聞名。|ˏɪnəˋveʃən
album|名詞|專輯；相簿|Their new album comes out today.|他們的新專輯今天發行。|ˋælbəm
singer|名詞|歌手|She is my favorite singer.|她是我最喜歡的歌手。|ˋsɪŋɚ
trail|名詞|小徑、步道|This hiking trail is easy.|這條健行步道很好走。|trel
trap|名詞|陷阱；（動詞）困住|It could be a trap.|這可能是陷阱。|træp
loose|形容詞|寬鬆的、鬆的|I like loose clothes.|我喜歡寬鬆的衣服。|lus
extension|名詞|延長；分機|Can I get an extension on the deadline?|截止日期可以延長嗎？|ɪkˋstɛnʃən
wealth|名詞|財富|Health is more important than wealth.|健康比財富更重要。|wɛlθ
gradually|副詞|逐漸地|The weather is gradually getting warmer.|天氣逐漸變暖。|ˋgrædʒuəlɪ
tank|名詞|水槽、油箱；坦克|The gas tank is almost empty.|油箱快空了。|tæŋk
evil|形容詞|邪惡的|The evil king was finally defeated.|邪惡的國王終於被打敗了。|ˋivəl
remarkable|形容詞|非凡的|She has a remarkable memory.|她的記憶力非凡。|rɪˋmɑrkəbəl
tune|名詞|曲調|I know this tune, but not the words.|我知道這首曲子，但不知道歌詞。|tun
grass|名詞|草|Please keep off the grass.|請勿踐踏草地。|græs
invitation|名詞|邀請|Thank you for the invitation.|謝謝你的邀請。|ˏɪnvɪˋteʃən
transition|名詞|轉變、過渡|The transition to a new school was hard.|轉到新學校的過程很辛苦。|trænˋzɪʃən
frighten|動詞|使害怕|Loud noises frighten my dog.|巨大的聲響會嚇到我的狗。|ˋfraɪtən
bid|動詞|出價；（名詞）出價|I will bid fifty dollars for the lamp.|我要出價五十美元買那盞燈。|bɪd
breed|名詞|品種；（動詞）繁殖|What breed is your dog?|你的狗是什麼品種？|brid
extraordinary|形容詞|非凡的、驚人的|What an extraordinary story!|多麼不可思議的故事！|ɪkˋstrɔrdəˏnɛrɪ
brilliant|形容詞|極聰明的、出色的|That's a brilliant idea.|那真是絕妙的主意。|ˋbrɪljənt
adviser|名詞|顧問|Talk to a financial adviser first.|先跟理財顧問談談。|ədˋvaɪzɚ
stem|名詞|莖|Cut the stems before you put them in water.|插進水裡前先修剪花莖。|stɛm
reverse|動詞|反轉、倒車|Be careful when you reverse the car.|倒車時要小心。|rɪˋvɝs
mode|名詞|模式|Please put your phone in silent mode.|請把手機調成靜音模式。|mod
mirror|名詞|鏡子|Look at yourself in the mirror.|照照鏡子看看自己。|ˋmɪrɚ
awful|形容詞|糟糕的|The weather was awful.|天氣糟透了。|ˋɔfəl
pose|動詞|擺姿勢；造成（問題）|Let's pose for a photo.|我們擺個姿勢拍照吧。|poz
adjust|動詞|調整、適應|You can adjust the height of the chair.|你可以調整椅子的高度。|əˋdʒʌst
creative|形容詞|有創意的|She is very creative.|她很有創意。|krɪˋetɪv
nowadays|副詞|現今|Nowadays, everyone has a phone.|現在人人都有手機。|ˋnaʊəˏdez
poem|名詞|詩|He wrote a poem for his wife.|他為妻子寫了一首詩。|ˋpoɪm
agricultural|形容詞|農業的|This is an agricultural region.|這裡是農業區。|ˏægrəˋkʌltʃərəl
competitor|名詞|競爭對手|Our competitor has lower prices.|我們競爭對手的價格比較低。|kəmˋpɛtətɚ
alcohol|名詞|酒精、酒|I don't drink alcohol.|我不喝酒。|ˋælkəˏhɔl
festival|名詞|節慶|The Moon Festival is in autumn.|中秋節在秋天。|ˋfɛstəvəl
vegetable|名詞|蔬菜|My favorite vegetable is broccoli.|我最喜歡的蔬菜是花椰菜。|ˋvɛdʒətəbəl
van|名詞|廂型車|They rented a van for the trip.|他們租了廂型車去旅行。|væn
confident|形容詞|有自信的|I'm confident that we will win.|我有信心我們會贏。|ˋkɑnfədənt
planet|名詞|行星|Earth is our planet.|地球是我們的星球。|ˋplænɪt
curve|名詞|曲線、彎道|Slow down before the curve.|過彎前要減速。|kɝv
knee|名詞|膝蓋|I hurt my knee yesterday.|我昨天傷到膝蓋。|ni
overcome|動詞|克服|I want to overcome my fear of water.|我想克服對水的恐懼。|ˏovɚˋkʌm
web|名詞|網路；蜘蛛網|I found the answer on the web.|我在網路上找到答案。|wɛb
depth|名詞|深度|What is the depth of the pool?|泳池有多深？|dɛpθ
entrance|名詞|入口|I'll meet you at the main entrance.|我在大門口跟你碰面。|ˋɛntrəns
log|名詞|原木；紀錄；（log in）登入|Put another log on the fire.|再放一根木柴到火裡。|lɔg
giant|形容詞|巨大的；（名詞）巨人|We saw a giant turtle.|我們看到一隻巨大的海龜。|ˋdʒaɪənt
god|名詞|神|People prayed to the god of the sea.|人們向海神祈禱。|gɑd
portion|名詞|一份、部分|The portions here are huge.|這裡的份量很大。|ˋpɔrʃən
substance|名詞|物質|This is a dangerous substance.|這是危險物質。|ˋsʌbstəns
extensive|形容詞|廣泛的|He has extensive experience in teaching.|他有豐富的教學經驗。|ɪkˋstɛnsɪv
interpret|動詞|解讀；口譯|How do you interpret this dream?|你怎麼解讀這個夢？|ɪnˋtɝprɪt
independence|名詞|獨立|Teenagers want more independence.|青少年想要更獨立。|ˏɪndɪˋpɛndəns
sugar|名詞|糖|Do you want sugar in your coffee?|你的咖啡要加糖嗎？|ˋʃʊgɚ
inner|形容詞|內部的、內心的|Reading gives me inner peace.|閱讀讓我內心平靜。|ˋɪnɚ
harm|名詞|傷害；（動詞）傷害|A little chocolate does no harm.|吃一點巧克力沒關係。|hɑrm
consult|動詞|諮詢|Consult your doctor before you take this.|服用前請先諮詢醫生。|kənˋsʌlt
pink|形容詞|粉紅色的|She painted her room pink.|她把房間漆成粉紅色。|pɪŋk
shadow|名詞|影子|The dog is chasing its shadow.|狗在追自己的影子。|ˋʃædo
strip|名詞|長條、帶狀物|Cut the paper into strips.|把紙剪成長條。|strɪp
smooth|形容詞|光滑的、順利的|The flight was very smooth.|這趟飛行很平穩。|smuð
intervention|名詞|介入、干預|Early intervention can help children learn.|早期介入能幫助孩子學習。|ˏɪntɚˋvɛnʃən
impress|動詞|使印象深刻|He wants to impress his boss.|他想讓主管刮目相看。|ɪmˋprɛs
exam|名詞|考試|I have an exam next week.|我下週有考試。|ɪgˋzæm
vice|形容詞|副的；（名詞）惡習|She is the vice president of the company.|她是公司的副總裁。|vaɪs
radical|形容詞|徹底的、激進的|We need a radical change.|我們需要徹底的改變。|ˋrædɪkəl
similarly|副詞|同樣地|The two sisters dress similarly.|那對姊妹穿著相似。|ˋsɪməlɚlɪ
behave|動詞|表現、守規矩|Please behave yourself.|請守規矩。|bɪˋhev
loud|形容詞|大聲的|The music is too loud.|音樂太大聲了。|laʊd
dimension|名詞|尺寸；面向|What are the dimensions of the room?|房間的尺寸是多少？|dɪˋmɛnʃən
subsequent|形容詞|隨後的|Subsequent tests were much easier.|後來的考試簡單多了。|ˋsʌbsəkwənt
infection|名詞|感染|He has an ear infection.|他耳朵感染發炎。|ɪnˋfɛkʃən
jacket|名詞|夾克|Take a jacket with you.|帶件夾克去。|ˋdʒækɪt
efficiency|名詞|效率|We need to improve our efficiency.|我們需要提升效率。|ɪˋfɪʃənsɪ
dirty|形容詞|髒的|Your shoes are dirty.|你的鞋子很髒。|ˋdɝtɪ
statistic|名詞|統計數字|This statistic surprised me.|這個統計數字讓我很驚訝。|stəˋtɪstɪk
regularly|副詞|定期地|You should see a dentist regularly.|你應該定期看牙醫。|ˋrɛgjəlɚlɪ
resort|名詞|度假村|We stayed at a beach resort.|我們住在海灘度假村。|rɪˋzɔrt
iron|名詞|鐵；熨斗|The gate is made of iron.|這扇大門是鐵做的。|ˋaɪɚn
broadcast|動詞|播送；（名詞）廣播節目|They will broadcast the game live.|他們會現場轉播這場比賽。|ˋbrɔdˏkæst
membership|名詞|會員資格|My gym membership ends in June.|我的健身房會員六月到期。|ˋmɛmbɚˏʃɪp
bread|名詞|麵包|I bought some fresh bread.|我買了一些新鮮麵包。|brɛd
blind|形容詞|失明的|Guide dogs help blind people.|導盲犬幫助視障者。|blaɪnd
pure|形容詞|純粹的|This sweater is pure wool.|這件毛衣是純羊毛的。|pjʊr
bloody|形容詞|流血的|He had a bloody nose.|他流鼻血了。|ˋblʌdɪ
ally|名詞|盟友|She is my closest ally at work.|她是我在工作上最親近的盟友。|ˋælaɪ
quantity|名詞|數量|Choose the size and quantity.|請選擇尺寸和數量。|ˋkwɑntətɪ
bend|動詞|彎曲|Bend your knees when you lift a box.|搬箱子時要彎膝蓋。|bɛnd
mature|形容詞|成熟的|He is very mature for his age.|以他的年紀來說，他很成熟。|məˋtʃʊr
briefly|副詞|簡短地|Let me briefly explain the plan.|讓我簡短說明這個計畫。|ˋbriflɪ
alarm|名詞|鬧鐘；警報|I didn't hear my alarm this morning.|我今天早上沒聽到鬧鐘。|əˋlɑrm
disturb|動詞|打擾|Please do not disturb.|請勿打擾。|dɪˋstɝb
sustain|動詞|維持|It is hard to sustain this speed.|這個速度很難維持。|səˋsten
flood|名詞|水災|The flood damaged many homes.|水災損壞了許多房屋。|flʌd
poverty|名詞|貧窮|Many families live in poverty.|許多家庭生活貧困。|ˋpɑvɚtɪ
crazy|形容詞|瘋狂的|That's a crazy idea.|那是個瘋狂的主意。|ˋkrezɪ
cite|動詞|引用、舉出|Please cite your sources.|請註明資料來源。|saɪt
newly|副詞|新近|This is a newly opened store.|這是一家新開的店。|ˋnulɪ
parallel|形容詞|平行的|The road is parallel to the river.|這條路和河流平行。|ˋpærəˏlɛl
gender|名詞|性別|The job is open to any gender.|這份工作不限性別。|ˋdʒɛndɚ
sponsor|名詞|贊助者；（動詞）贊助|The event has a new sponsor.|這個活動有了新的贊助商。|ˋspɑnsɚ
boot|名詞|靴子|I need a pair of winter boots.|我需要一雙冬天的靴子。|but
accurate|形容詞|準確的|Is this clock accurate?|這個時鐘準嗎？|ˋækjərɪt
dealer|名詞|經銷商|I bought it from a car dealer.|我是跟汽車經銷商買的。|ˋdilɚ
button|名詞|按鈕；鈕扣|Press the red button.|按下紅色按鈕。|ˋbʌtən
burden|名詞|負擔|I don't want to be a burden to you.|我不想成為你的負擔。|ˋbɝdən
desert|名詞|沙漠|It is cold in the desert at night.|沙漠晚上很冷。|ˋdɛzɚt
mate|名詞|同伴、朋友|He is a mate from school.|他是我學校的朋友。|met
occasionally|副詞|偶爾|I occasionally work from home.|我偶爾在家工作。|əˋkeʒənəlɪ
shareholder|名詞|股東|The shareholders voted on the plan.|股東對計畫進行了表決。|ˋʃɛrˏholdɚ
bowl|名詞|碗|I ate a bowl of noodles.|我吃了一碗麵。|bol
discovery|名詞|發現|It was an important discovery.|那是個重要的發現。|dɪˋskʌvərɪ
resistance|名詞|抵抗、阻力|The plan met strong resistance.|這項計畫遭到強烈反對。|rɪˋzɪstəns
bath|名詞|泡澡|I take a hot bath every night.|我每晚泡熱水澡。|bæθ
frequency|名詞|頻率|The frequency of buses is lower on Sundays.|星期日的公車班次較少。|ˋfrikwənsɪ
criticize|動詞|批評|Don't criticize him in front of others.|不要在別人面前批評他。|ˋkrɪtɪˏsaɪz
tap|名詞|水龍頭；（動詞）輕敲|Please turn off the tap.|請關水龍頭。|tæp
philosophy|名詞|哲學|He studied philosophy in college.|他大學讀哲學。|fəˋlɑsəfɪ
lip|名詞|嘴唇|I bit my lip by accident.|我不小心咬到嘴唇。|lɪp
attribute|動詞|歸因於（attribute to）|She attributes her success to hard work.|她把成功歸因於努力。|əˋtrɪbjut
apologize|動詞|道歉|I want to apologize for being late.|我想為遲到道歉。|əˋpɑləˏdʒaɪz
approval|名詞|批准、認可|We need the manager's approval.|我們需要經理的批准。|əˋpruvəl
grab|動詞|抓取；隨便吃點|Let's grab some lunch.|我們去吃點午餐吧。|græb
entitle|動詞|使有資格|This card entitles you to a discount.|這張卡讓你享有折扣。|ɪnˋtaɪtəl
lend|動詞|借出|Can you lend me some money?|你可以借我一些錢嗎？|lɛnd
involvement|名詞|參與|Thank you for your involvement in the project.|謝謝你參與這個專案。|ɪnˋvɑlvmənt
exposure|名詞|接觸、暴露|Avoid too much exposure to the sun.|避免曝曬過多陽光。|ɪkˋspoʒɚ
conventional|形容詞|傳統的、慣例的|He chose a conventional wedding.|他選擇了傳統的婚禮。|kənˋvɛnʃənəl
digital|形容詞|數位的|I prefer digital books.|我比較喜歡電子書。|ˋdɪdʒətəl
translate|動詞|翻譯|Can you translate this into English?|你可以把這個翻成英文嗎？|trænsˋlet
edit|動詞|編輯|I need to edit this video.|我需要剪輯這部影片。|ˋɛdɪt
formation|名詞|形成|We studied the formation of clouds.|我們學了雲的形成。|fɔrˋmeʃən
deposit|名詞|訂金；存款|You need to pay a deposit first.|你需要先付訂金。|dɪˋpɑzɪt
pleasant|形容詞|愉快的|We had a pleasant evening.|我們度過了愉快的夜晚。|ˋplɛzənt
overseas|副詞|在海外|My son is studying overseas.|我兒子在國外讀書。|ˏovɚˋsiz
advocate|動詞|提倡|They advocate for animal rights.|他們提倡動物權利。|ˋædvəˏket
establishment|名詞|建立；機構|The establishment of the school took two years.|創立這所學校花了兩年。|ɪˋstæblɪʃmənt
summary|名詞|摘要|Please write a short summary.|請寫一份簡短的摘要。|ˋsʌmərɪ
rough|形容詞|粗糙的；粗略的|This is just a rough idea.|這只是粗略的想法。|rʌf
pen|名詞|筆|Can I borrow a pen?|可以借我一枝筆嗎？|pɛn
recovery|名詞|康復、恢復|We wish you a quick recovery.|祝你早日康復。|rɪˋkʌvərɪ
seal|動詞|密封；（名詞）海豹|Seal the bag to keep it fresh.|把袋子封好以保持新鮮。|sil
tube|名詞|管子、軟管|I need a new tube of toothpaste.|我需要一條新牙膏。|tub
tower|名詞|塔|You can see the tower from here.|從這裡可以看到那座塔。|ˋtaʊɚ
characterize|動詞|以…為特徵、描述|How would you characterize your boss?|你會怎麼形容你的主管？|ˋkærɪktəˏraɪz
specify|動詞|具體說明|Please specify the size and color.|請註明尺寸和顏色。|ˋspɛsəˏfaɪ
exact|形容詞|確切的|What is the exact time?|確切的時間是幾點？|ɪgˋzækt
spin|動詞|旋轉|Spin the wheel to win a prize.|轉動輪盤贏獎品。|spɪn
operator|名詞|操作員；接線員|The operator put me through to the hotel.|接線員幫我接通了飯店。|ˋɑpəˏretɚ
infant|名詞|嬰兒|The infant is only two weeks old.|這名嬰兒才兩週大。|ˋɪnfənt
dig|動詞|挖|The dog likes to dig holes.|這隻狗喜歡挖洞。|dɪg
drag|動詞|拖|You can drag the file to this folder.|你可以把檔案拖到這個資料夾。|dræg
mount|動詞|安裝、固定；騎上|We want to mount the TV on the wall.|我們想把電視掛在牆上。|maʊnt
wrap|動詞|包、裹|Can you wrap this as a gift?|可以幫我包裝成禮物嗎？|ræp
anticipate|動詞|預期|We don't anticipate any problems.|我們預期不會有任何問題。|ænˋtɪsəˏpet
dependent|形容詞|依賴的|I am too dependent on my phone.|我太依賴手機了。|dɪˋpɛndənt
specialize|動詞|專門從事|This shop specializes in cheese.|這家店專賣起司。|ˋspɛʃəˏlaɪz
angle|名詞|角度|Take the photo from this angle.|從這個角度拍照。|ˋæŋgəl
chicken|名詞|雞肉、雞|I'd like the chicken, please.|我要點雞肉。|ˋtʃɪkən
anxiety|名詞|焦慮|Deep breathing can reduce anxiety.|深呼吸可以減輕焦慮。|æŋˋzaɪətɪ
virus|名詞|病毒|My computer has a virus.|我的電腦中毒了。|ˋvaɪrəs
precisely|副詞|精確地、正好|The show starts at precisely eight.|表演八點整開始。|prɪˋsaɪslɪ
rival|名詞|對手|The two companies are rivals.|這兩家公司是競爭對手。|ˋraɪvəl
offense|名詞|冒犯；違法行為|No offense, but I don't like it.|無意冒犯，但我不喜歡。|əˋfɛns
detect|動詞|察覺、偵測|The machine can detect metal.|這台機器能偵測金屬。|dɪˋtɛkt
teenager|名詞|青少年|My daughter is a teenager now.|我女兒現在是青少年了。|ˋtinˏedʒɚ
admire|動詞|欽佩、欣賞|I admire your courage.|我佩服你的勇氣。|ədˋmaɪr
moderate|形容詞|適度的、中等的|Moderate exercise is good for you.|適度運動對你有好處。|ˋmɑdərɪt
surgery|名詞|外科手術|She needs surgery on her knee.|她的膝蓋需要動手術。|ˋsɝdʒərɪ
musician|名詞|音樂家|He is a talented musician.|他是有才華的音樂家。|mjuˋzɪʃən
significance|名詞|重要性、意義|What is the significance of this date?|這個日期有什麼意義？|sɪgˋnɪfɪkəns
shower|名詞|淋浴；陣雨|I'm going to take a shower.|我要去沖澡。|ˋʃaʊɚ
illegal|形容詞|非法的|It is illegal to park here.|在這裡停車是違法的。|ɪˋligəl
charity|名詞|慈善機構|I gave my old clothes to charity.|我把舊衣服捐給慈善機構。|ˋtʃærətɪ
universal|形容詞|普遍的|Music is a universal language.|音樂是共通的語言。|ˏjunəˋvɝsəl
cigarette|名詞|香菸|He smokes ten cigarettes a day.|他一天抽十根菸。|ˏsɪgəˋrɛt
constitute|動詞|構成|Women constitute half of the staff.|女性占員工的一半。|ˋkɑnstəˏtut
adequate|形容詞|足夠的|Is the parking adequate for fifty cars?|停車位夠停五十台車嗎？|ˋædəkwɪt
consultant|名詞|顧問|We hired a consultant to help us.|我們請了一位顧問來幫忙。|kənˋsʌltənt
historian|名詞|歷史學家|The historian wrote about old Taipei.|那位歷史學家寫了關於老台北的書。|hɪˋstɔrɪən
cousin|名詞|表（堂）兄弟姊妹|My cousin is getting married.|我表妹要結婚了。|ˋkʌzən
visual|形容詞|視覺的|I am a visual learner.|我是視覺型的學習者。|ˋvɪʒuəl
stupid|形容詞|愚蠢的|I made a stupid mistake.|我犯了愚蠢的錯誤。|ˋstupɪd
keen|形容詞|熱衷的、渴望的|She is keen to learn English.|她很想學英文。|kin
ethnic|形容詞|種族的、民族的|The city has many ethnic groups.|這個城市有許多族群。|ˋɛθnɪk
twin|名詞|雙胞胎之一|I have a twin sister.|我有個雙胞胎姊姊。|twɪn
clinical|形容詞|臨床的|The drug is in clinical trials.|這種藥正在做臨床試驗。|ˋklɪnɪkəl
eastern|形容詞|東方的、東部的|They live in eastern Taiwan.|他們住在台灣東部。|ˋistɚn
forecast|名詞|預報、預測|Did you check the weather forecast?|你有看天氣預報嗎？|ˋfɔrˏkæst
segment|名詞|部分、片段|This segment of the road is closed.|這段路封閉了。|ˋsɛgmənt
custom|名詞|習俗；（customs）海關|This is an old local custom.|這是當地的古老習俗。|ˋkʌstəm
adapt|動詞|適應|It takes time to adapt to a new place.|適應新地方需要時間。|əˋdæpt
sand|名詞|沙|There is sand in my shoes.|我的鞋子裡有沙子。|sænd
cap|名詞|鴨舌帽；蓋子|He wore a baseball cap.|他戴了一頂棒球帽。|kæp
prompt|形容詞|迅速的；（動詞）促使|Thank you for your prompt reply.|謝謝你迅速回覆。|prɑmpt
charm|名詞|魅力|The old town has a lot of charm.|這座老城很有魅力。|tʃɑrm
react|動詞|反應|How did she react to the news?|她對這個消息有什麼反應？|rɪˋækt
lecture|名詞|講課、演講|The lecture lasted two hours.|這堂課上了兩小時。|ˋlɛktʃɚ
venture|名詞|（有風險的）事業|This is our first business venture.|這是我們第一次創業。|ˋvɛntʃɚ
compound|名詞|化合物、複合物|Water is a simple compound.|水是一種簡單的化合物。|ˋkɑmpaʊnd
rescue|動詞|救援|Firefighters rescued the cat.|消防員救了那隻貓。|ˋrɛskju
mess|名詞|一團亂|Sorry about the mess.|抱歉這裡很亂。|mɛs
preference|名詞|偏好|Do you have a seat preference?|你有偏好的座位嗎？|ˋprɛfərəns
comprehensive|形容詞|全面的|This is a comprehensive guide to Japan.|這是一本完整的日本旅遊指南。|ˏkɑmprɪˋhɛnsɪv
incentive|名詞|動機、獎勵|The bonus is a good incentive.|獎金是很好的激勵。|ɪnˋsɛntɪv
league|名詞|聯盟|They are the best team in the league.|他們是聯盟中最強的隊伍。|lig
dialog|名詞|對話|A dialog box appeared on the screen.|螢幕上出現了對話框。|ˋdaɪəˏlɔg
cream|名詞|奶油、鮮奶油；乳霜|I'd like some ice cream.|我想要一些冰淇淋。|krim
rapid|形容詞|快速的|There was a rapid rise in prices.|物價快速上漲。|ˋræpɪd
cancel|動詞|取消|I need to cancel my appointment.|我需要取消預約。|ˋkænsəl
regret|動詞|後悔；（名詞）遺憾|You won't regret it.|你不會後悔的。|rɪˋgrɛt
dismiss|動詞|不予理會；解散|Don't dismiss the idea so quickly.|別那麼快否定這個想法。|dɪˋsmɪs
margin|名詞|頁邊空白；差距|She wrote notes in the margin.|她在頁邊空白處寫筆記。|ˋmɑrdʒɪn
beneath|介系詞|在…下方|The box is beneath the stairs.|箱子在樓梯下方。|bɪˋniθ
opponent|名詞|對手|My opponent was much taller than me.|我的對手比我高很多。|əˋponənt
resist|動詞|抗拒、忍住|I can't resist chocolate.|我抗拒不了巧克力。|rɪˋzɪst
capability|名詞|能力|This task is beyond my capability.|這項任務超出我的能力。|ˏkepəˋbɪlətɪ
absolute|形容詞|絕對的|The trip was an absolute disaster.|那趟旅行根本是場災難。|ˋæbsəˏlut
correspond|動詞|相符、對應|The number should correspond to your seat.|這個號碼應該和你的座位相符。|ˏkɔrəˋspɑnd
stroke|名詞|中風；筆劃|My grandfather had a stroke last year.|我爺爺去年中風了。|strok
dare|動詞|敢|I don't dare tell her the truth.|我不敢告訴她真相。|dɛr
barrier|名詞|障礙|Language can be a barrier.|語言可能是一種障礙。|ˋbærɪɚ
rid|動詞|擺脫（get rid of）|I need to get rid of these old clothes.|我需要清掉這些舊衣服。|rɪd
divorce|名詞|離婚|They are getting a divorce.|他們要離婚了。|dɪˋvɔrs
ruin|動詞|毀掉|The rain ruined our picnic.|雨毀了我們的野餐。|ˋruɪn
bury|動詞|埋葬、埋|The dog wants to bury its bone.|狗想把骨頭埋起來。|ˋbɛrɪ
counsel|名詞|忠告、勸告|He gave me wise counsel.|他給了我明智的忠告。|ˋkaʊnsəl
tendency|名詞|傾向|He has a tendency to talk too much.|他有話太多的傾向。|ˋtɛndənsɪ
frequent|形容詞|頻繁的|She is a frequent visitor to the library.|她是圖書館的常客。|ˋfrikwənt
motor|名詞|馬達|The fan has a quiet motor.|這台電風扇的馬達很安靜。|ˋmotɚ
survival|名詞|生存|Food and water are necessary for survival.|食物和水是生存必需的。|sɚˋvaɪvəl
counter|名詞|櫃台；流理台|Please pay at the counter.|請到櫃台付款。|ˋkaʊntɚ
possess|動詞|擁有|He possesses great musical talent.|他擁有出色的音樂才華。|pəˋzɛs
permission|名詞|許可|You need permission to enter this room.|進入這個房間需要許可。|pɚˋmɪʃən
valley|名詞|山谷|The village is in a green valley.|村莊位於綠色的山谷裡。|ˋvælɪ
float|動詞|漂浮|Wood floats on water.|木頭會浮在水上。|flot
mad|形容詞|生氣的；瘋狂的|Are you mad at me?|你在生我的氣嗎？|mæd
greatly|副詞|非常、大大地|Your help is greatly appreciated.|非常感謝您的幫忙。|ˋgretlɪ
visible|形容詞|看得見的|The moon is visible tonight.|今晚看得到月亮。|ˋvɪzəbəl
electric|形容詞|電動的|He bought an electric car.|他買了一輛電動車。|ɪˋlɛktrɪk
impressive|形容詞|令人印象深刻的|Your progress is impressive.|你的進步令人刮目相看。|ɪmˋprɛsɪv
evolution|名詞|演化、發展|The book explains the evolution of language.|這本書解釋語言的演變。|ˏɛvəˋluʃən
awareness|名詞|意識、認識|We need more awareness of this problem.|大家需要更了解這個問題。|əˋwɛrnɪs
violent|形容詞|暴力的、猛烈的|The movie is too violent for children.|這部電影對孩子來說太暴力了。|ˋvaɪələnt
slave|名詞|奴隸|Don't be a slave to your phone.|不要當手機的奴隸。|slev
wealthy|形容詞|富有的|She comes from a wealthy family.|她來自富裕的家庭。|ˋwɛlθɪ
architecture|名詞|建築（學）|I love the architecture of this city.|我喜歡這座城市的建築。|ˋɑrkəˏtɛktʃɚ
acceptable|形容詞|可接受的|Is this answer acceptable?|這個答案可以接受嗎？|əkˋsɛptəbəl
journal|名詞|日記；期刊|I write in my journal every night.|我每晚寫日記。|ˋdʒɝnəl
coal|名詞|煤炭|The old train runs on coal.|這輛老火車燒煤炭行駛。|kol
measurement|名詞|測量、尺寸|I took the measurements of the room.|我量了房間的尺寸。|ˋmɛʒɚmənt
random|形容詞|隨機的|Pick a random number.|隨便選一個數字。|ˋrændəm
successfully|副詞|成功地|You have successfully logged in.|您已成功登入。|səkˋsɛsfəlɪ
depress|動詞|使沮喪|Rainy days depress me.|下雨天讓我心情低落。|dɪˋprɛs
illustration|名詞|插圖|The book has beautiful illustrations.|這本書有漂亮的插圖。|ˏɪləˋstreʃən
burst|動詞|爆裂、突然…起來|The balloon burst with a loud noise.|氣球砰的一聲爆了。|bɝst
privilege|名詞|特權、榮幸|It was a privilege to work with you.|能與您共事是我的榮幸。|ˋprɪvlɪdʒ
buyer|名詞|買家|We found a buyer for our house.|我們找到了房子的買主。|ˋbaɪɚ
mutual|形容詞|互相的、共同的|We met through a mutual friend.|我們是透過共同的朋友認識的。|ˋmjutʃuəl
rail|名詞|鐵路；欄杆|It is cheaper to travel by rail.|搭火車旅行比較便宜。|rel
motivate|動詞|激勵|How do you motivate yourself to exercise?|你如何激勵自己去運動？|ˋmotəˏvet
laboratory|名詞|實驗室|She works in a laboratory.|她在實驗室工作。|ˋlæbrəˏtɔrɪ
mortgage|名詞|房貸|We pay the mortgage every month.|我們每個月繳房貸。|ˋmɔrgɪdʒ
promotion|名詞|升職；促銷|Congratulations on your promotion!|恭喜你升職！|prəˋmoʃən
passion|名詞|熱情|He has a passion for cooking.|他對烹飪充滿熱情。|ˋpæʃən
champion|名詞|冠軍|She is the world champion.|她是世界冠軍。|ˋtʃæmpɪən
fulfill|動詞|實現、履行|He worked hard to fulfill his dream.|他努力實現自己的夢想。|fʊlˋfɪl
dust|名詞|灰塵|The shelf is covered with dust.|架子上滿是灰塵。|dʌst
dedicate|動詞|奉獻|She dedicated her life to teaching.|她一生奉獻給教育。|ˋdɛdəˏket
roughly|副詞|大約、粗略地|It takes roughly an hour.|大約需要一小時。|ˋrʌflɪ
skirt|名詞|裙子|She wore a long skirt.|她穿了一件長裙。|skɝt
province|名詞|省|Which province are you from?|你來自哪一省？|ˋprɑvɪns
march|動詞|行進；遊行|The band marched down the street.|樂隊沿著街道行進。|mɑrtʃ
evaluation|名詞|評估|My yearly evaluation is next week.|我的年度考核在下週。|ɪˏvæljuˋeʃən
compromise|名詞|妥協；（動詞）妥協|We finally reached a compromise.|我們終於達成妥協。|ˋkɑmprəˏmaɪz
accomplish|動詞|完成、達成|You can accomplish a lot in one hour.|你一小時可以完成很多事。|əˋkɑmplɪʃ
weakness|名詞|弱點|Chocolate is my weakness.|巧克力是我的弱點。|ˋwiknɪs
announcement|名詞|宣布、公告|I have an announcement to make.|我有事情要宣布。|əˋnaʊnsmənt
salt|名詞|鹽|Could you pass the salt?|可以把鹽遞給我嗎？|sɔlt
glance|動詞|瞥一眼|She glanced at her watch.|她瞥了一眼手錶。|glæns
opera|名詞|歌劇|Have you ever been to the opera?|你看過歌劇嗎？|ˋɑpərə
contest|名詞|比賽|She won the singing contest.|她贏了歌唱比賽。|ˋkɑntɛst
brush|動詞|刷；（名詞）刷子|Brush your teeth before bed.|睡前要刷牙。|brʌʃ
embarrass|動詞|使尷尬|Please don't embarrass me.|請不要讓我難堪。|ɪmˋbærəs
gallery|名詞|畫廊、美術館|The gallery is free on Sundays.|美術館星期天免費。|ˋgælərɪ
genetic|形容詞|遺傳的、基因的|Eye color is genetic.|眼睛的顏色是遺傳的。|dʒəˋnɛtɪk
aggressive|形容詞|有攻擊性的|That dog looks aggressive.|那隻狗看起來很兇。|əˋgrɛsɪv
chest|名詞|胸口|I have a pain in my chest.|我胸口會痛。|tʃɛst
format|名詞|格式|Please send it in this format.|請用這個格式寄出。|ˋfɔrˏmæt
literary|形容詞|文學的|He won a literary prize.|他得了文學獎。|ˋlɪtəˏrɛrɪ
govern|動詞|治理|It is not easy to govern a country.|治理國家並不容易。|ˋgʌvɚn
embrace|動詞|擁抱；欣然接受|We should embrace new ideas.|我們應該欣然接受新觀念。|ɪmˋbres
praise|動詞|稱讚；（名詞）稱讚|The teacher praised her work.|老師稱讚她的作品。|prez
silent|形容詞|安靜的、沉默的|Please keep your phone on silent.|請將手機設為靜音。|ˋsaɪlənt
pump|名詞|幫浦；（動詞）抽、打氣|I need a pump for my bike.|我需要腳踏車打氣筒。|pʌmp
publisher|名詞|出版社|The publisher liked her novel.|出版社喜歡她的小說。|ˋpʌblɪʃɚ
celebration|名詞|慶祝|We had a small birthday celebration.|我們辦了小小的生日慶祝會。|ˏsɛləˋbreʃən
golf|名詞|高爾夫球|My father plays golf on weekends.|我爸爸週末打高爾夫球。|gɔlf
compensation|名詞|賠償、補償|He received compensation for his injury.|他因受傷得到賠償。|ˏkɑmpənˋseʃən
classical|形容詞|古典的|I listen to classical music when I work.|我工作時聽古典音樂。|ˋklæsɪkəl
weigh|動詞|秤重、重達|How much does this bag weigh?|這個包包有多重？|we
versus|介系詞|對、相較於|It's our team versus yours tonight.|今晚是我們隊對上你們隊。|ˋvɝsəs
deficit|名詞|赤字、不足|The country has a large trade deficit.|這個國家有巨額貿易赤字。|ˋdɛfəsɪt
modify|動詞|修改|You can modify your order online.|你可以在網路上修改訂單。|ˋmɑdəˏfaɪ
flash|動詞|閃爍；（名詞）閃光|A light flashed in the dark.|黑暗中有道光閃了一下。|flæʃ
friendship|名詞|友誼|Our friendship means a lot to me.|我們的友誼對我很重要。|ˋfrɛndʃɪp
profession|名詞|職業|Teaching is a respected profession.|教書是受人敬重的職業。|prəˋfɛʃən
literally|副詞|照字面；真的|I literally ran all the way here.|我真的是一路跑過來的。|ˋlɪtərəlɪ
equation|名詞|方程式|Can you solve this equation?|你會解這個方程式嗎？|ɪˋkweʒən
gesture|名詞|手勢；表示|Sending flowers was a kind gesture.|送花是很貼心的舉動。|ˋdʒɛstʃɚ
entertain|動詞|娛樂；招待|He entertained the children with stories.|他說故事逗孩子們開心。|ˏɛntɚˋten
fantastic|形容詞|極好的|The view is fantastic.|景色真棒。|fænˋtæstɪk
assign|動詞|分派|The teacher assigned us a project.|老師分派了一項作業給我們。|əˋsaɪn
inflation|名詞|通貨膨脹|Inflation makes everything more expensive.|通貨膨脹讓所有東西都變貴。|ɪnˋfleʃən
historic|形容詞|歷史性的、有歷史意義的|This is a historic building.|這是一棟歷史建築。|hɪˋstɔrɪk
injure|動詞|使受傷|He injured his back at work.|他工作時傷到背部。|ˋɪndʒɚ
remote|形容詞|遙遠的；遠端的|They live in a remote village.|他們住在偏遠的村莊。|rɪˋmot
therapy|名詞|治療|She goes to therapy once a week.|她每週去做一次治療。|ˋθɛrəpɪ
orange|名詞|柳橙；（形容詞）橘色的|Would you like an orange?|你要吃柳橙嗎？|ˋɔrɪndʒ
twist|動詞|扭轉、扭傷|Twist the lid to open the jar.|轉動蓋子把罐子打開。|twɪst
personnel|名詞|全體人員|Only medical personnel can enter.|只有醫護人員可以進入。|ˏpɝsəˋnɛl
imagination|名詞|想像力|Children have a great imagination.|孩子的想像力很豐富。|ɪˏmædʒəˋneʃən
disagree|動詞|不同意|I'm sorry, but I disagree.|抱歉，我不同意。|ˏdɪsəˋgri
throat|名詞|喉嚨|I have a sore throat.|我喉嚨痛。|θrot
insight|名詞|深刻的見解|The book gave me a new insight.|這本書給了我新的見解。|ˋɪnˏsaɪt
tackle|動詞|著手處理|Let's tackle the biggest problem first.|我們先處理最大的問題吧。|ˋtækəl
forever|副詞|永遠|I will remember this day forever.|我會永遠記得這一天。|fɚˋɛvɚ
exceed|動詞|超過|Do not exceed the speed limit.|不要超速。|ɪkˋsid
expenditure|名詞|支出|We need to cut our expenditure.|我們需要削減支出。|ɪkˋspɛndətʃɚ
joy|名詞|喜悅|Her face was full of joy.|她滿臉喜悅。|dʒɔɪ
pregnant|形容詞|懷孕的|My sister is six months pregnant.|我姊姊懷孕六個月了。|ˋprɛgnənt
reliable|形容詞|可靠的|I need a reliable car.|我需要一台可靠的車。|rɪˋlaɪəbəl
gear|名詞|裝備；排檔|We bought some camping gear.|我們買了一些露營裝備。|gɪr
click|動詞|點擊|Click here to learn more.|點這裡了解更多。|klɪk
poet|名詞|詩人|He is a famous poet.|他是有名的詩人。|ˋpoɪt
fortune|名詞|一大筆錢；運氣|This watch cost a fortune.|這支手錶花了一大筆錢。|ˋfɔrtʃən
ceremony|名詞|典禮|The wedding ceremony starts at two.|結婚典禮兩點開始。|ˋsɛrəˏmonɪ
pile|名詞|一堆|There is a pile of books on my desk.|我桌上有一堆書。|paɪl
pig|名詞|豬|The farmer has ten pigs.|這位農夫養了十隻豬。|pɪg
mixture|名詞|混合物|Pour the mixture into a bowl.|把混合好的材料倒進碗裡。|ˋmɪkstʃɚ
automatically|副詞|自動地|The door opens automatically.|門會自動打開。|ˏɔtəˋmætɪklɪ
scholar|名詞|學者|She is a respected scholar.|她是受人敬重的學者。|ˋskɑlɚ
psychological|形容詞|心理的|Stress can cause psychological problems.|壓力會造成心理問題。|ˏsaɪkəˋlɑdʒɪkəl
dramatically|副詞|劇烈地、大幅地|Prices have risen dramatically.|價格大幅上漲。|drəˋmætɪklɪ
stake|名詞|利害關係；（at stake）攸關|His job is at stake.|他的工作可能不保。|stek
creature|名詞|生物|Strange creatures live in the deep sea.|深海裡住著奇怪的生物。|ˋkritʃɚ
partnership|名詞|合作關係|The two schools formed a partnership.|兩所學校建立了合作關係。|ˋpɑrtnɚˏʃɪp
participation|名詞|參與|Thank you for your participation.|謝謝你的參與。|pɑrˏtɪsəˋpeʃən
clause|名詞|條款；子句|Read the last clause of the contract.|看一下合約的最後一條。|klɔz
penalty|名詞|處罰、罰款|There is a penalty for late payment.|遲繳要付罰金。|ˋpɛnəltɪ
chamber|名詞|會議廳；（特定用途的）房間|The meeting is in the council chamber.|會議在議事廳舉行。|ˋtʃembɚ
fancy|形容詞|高級的、花俏的|We went to a fancy restaurant.|我們去了一家高級餐廳。|ˋfænsɪ
poetry|名詞|詩（總稱）|She enjoys reading poetry.|她喜歡讀詩。|ˋpoɪtrɪ
chat|動詞|聊天；（名詞）聊天|We chat online every night.|我們每晚在網路上聊天。|tʃæt
clothing|名詞|衣物（總稱）|Bring warm clothing for the trip.|旅行請帶保暖衣物。|ˋkloðɪŋ
evolve|動詞|演變、進化|Languages evolve over time.|語言會隨著時間演變。|ɪˋvɑlv
sake|名詞|緣故（for the sake of）|They stayed together for the sake of the kids.|他們為了孩子繼續在一起。|sek
shelf|名詞|架子|Put the book back on the shelf.|把書放回架子上。|ʃɛlf
boost|動詞|提升|Exercise can boost your mood.|運動可以提振心情。|bust
tail|名詞|尾巴|The dog is wagging its tail.|狗在搖尾巴。|tel
possession|名詞|擁有物；持有|This ring is my most valued possession.|這枚戒指是我最珍貴的東西。|pəˋzɛʃən
abortion|名詞|墮胎|Abortion is legal in some countries.|墮胎在某些國家是合法的。|əˋbɔrʃən
curious|形容詞|好奇的|I'm curious about your job.|我對你的工作很好奇。|ˋkjʊrɪəs
wooden|形容詞|木製的|He made a wooden chair.|他做了一張木椅。|ˋwʊdən
boom|名詞|繁榮、激增|There was a boom in online shopping.|網路購物曾大幅成長。|bum
tale|名詞|故事|It is a tale about a brave girl.|這是關於一個勇敢女孩的故事。|tel
democratic|形容詞|民主的|We live in a democratic country.|我們生活在民主國家。|ˏdɛməˋkrætɪk
maintenance|名詞|維修、保養|The elevator is closed for maintenance.|電梯因維修暫停使用。|ˋmentənəns
consequently|副詞|因此|He overslept and consequently was late.|他睡過頭，因此遲到了。|ˋkɑnsəkwəntlɪ
pot|名詞|鍋子、壺|I made a pot of soup.|我煮了一鍋湯。|pɑt
cow|名詞|母牛|The cows are eating grass.|母牛在吃草。|kaʊ
strengthen|動詞|加強|This exercise will strengthen your legs.|這個運動會強化你的腿部。|ˋstrɛŋθən
whilst|連接詞|當…的時候（英式）|Please don't talk whilst I'm speaking.|我說話時請不要講話。|waɪlst
constraint|名詞|限制|We have time and budget constraints.|我們有時間和預算的限制。|kənˋstrent
fold|動詞|摺疊|Please fold your clothes.|請把衣服摺好。|fold
bin|名詞|垃圾桶、箱子|Put your trash in the bin.|把垃圾丟進垃圾桶。|bɪn
undergo|動詞|經歷、接受|She will undergo surgery next week.|她下週將接受手術。|ˏʌndɚˋgo
potentially|副詞|可能地|This is a potentially dangerous situation.|這是可能有危險的情況。|pəˋtɛnʃəlɪ
scope|名詞|範圍|That is outside the scope of this meeting.|那不在這次會議的範圍內。|skop
pretend|動詞|假裝|Don't pretend you didn't hear me.|別假裝沒聽到我說話。|prɪˋtɛnd
diversity|名詞|多樣性|The city is proud of its diversity.|這座城市以它的多元為榮。|daɪˋvɝsətɪ
allege|動詞|指控、聲稱|They allege that he stole the money.|他們指控他偷了錢。|əˋlɛdʒ
pride|名詞|驕傲、自豪|She takes pride in her work.|她以自己的工作為榮。|praɪd
intense|形容詞|強烈的|The heat was intense.|熱得很厲害。|ɪnˋtɛns
inquiry|名詞|詢問；調查|Thank you for your inquiry.|謝謝您的詢問。|ɪnˋkwaɪrɪ
resign|動詞|辭職|He decided to resign from his job.|他決定辭職。|rɪˋzaɪn
craft|名詞|工藝、手工藝|She sells her craft at the market.|她在市集賣自己的手工藝品。|kræft
strict|形容詞|嚴格的|My parents were very strict.|我爸媽以前很嚴格。|strɪkt
concrete|形容詞|具體的；（名詞）混凝土|We need a concrete plan.|我們需要具體的計畫。|ˋkɑnkrit
shell|名詞|殼|She found a shell on the beach.|她在海灘上找到一個貝殼。|ʃɛl
damn|感嘆詞|（粗話）可惡、該死|Damn, I forgot my wallet.|可惡，我忘了帶錢包。|dæm
distinct|形容詞|明顯不同的|The two flavors are quite distinct.|這兩種口味很不一樣。|dɪˋstɪŋkt
humor|名詞|幽默|He has a good sense of humor.|他很有幽默感。|ˋhjumɚ
limitation|名詞|限制、侷限|Everyone has their own limitations.|每個人都有自己的侷限。|ˏlɪmɪˋteʃən
indication|名詞|跡象|There is no indication of a problem.|沒有任何出問題的跡象。|ˏɪndəˋkeʃən
stability|名詞|穩定|Children need love and stability.|孩子需要愛和穩定。|stəˋbɪlətɪ
wise|形容詞|有智慧的、明智的|That was a wise decision.|那是明智的決定。|waɪz
neglect|動詞|忽略、疏於照顧|Don't neglect your health.|不要忽略你的健康。|nɪˋglɛkt
compose|動詞|作曲；組成|He composed this song for his wife.|他為妻子寫了這首歌。|kəmˋpoz
jail|名詞|監獄|He went to jail for stealing.|他因偷竊入獄。|dʒel
shelter|名詞|遮蔽處、收容所|We adopted a cat from the shelter.|我們從收容所領養了一隻貓。|ˋʃɛltɚ
mere|形容詞|僅僅的|The trip took a mere ten minutes.|這趟路只花了十分鐘。|mɪr
carbon|名詞|碳|Trees take in carbon from the air.|樹會吸收空氣中的碳。|ˋkɑrbən
regulate|動詞|調節、管制|This button regulates the temperature.|這個按鈕調節溫度。|ˋrɛgjəˏlet
cheese|名詞|起司|I'd like a cheese sandwich.|我要一份起司三明治。|tʃiz
trigger|動詞|引發|Certain foods can trigger a headache.|某些食物會引發頭痛。|ˋtrɪgɚ
pipe|名詞|管子|The water pipe is leaking.|水管在漏水。|paɪp
destruction|名詞|破壞|The storm caused great destruction.|暴風雨造成很大的破壞。|dɪˋstrʌkʃən
guitar|名詞|吉他|I'm learning to play the guitar.|我正在學吉他。|gɪˋtɑr
flag|名詞|旗子|There is a flag on the roof.|屋頂上有一面旗子。|flæg
piano|名詞|鋼琴|She plays the piano very well.|她鋼琴彈得很好。|pɪˋæno
magic|名詞|魔法、魔術|He showed us a magic trick.|他變了一個魔術給我們看。|ˋmædʒɪk
mystery|名詞|謎|His age is a mystery.|他的年齡是個謎。|ˋmɪstərɪ
ski|動詞|滑雪|Do you know how to ski?|你會滑雪嗎？|ski
whisper|動詞|小聲說|She whispered something in my ear.|她在我耳邊小聲說了些話。|ˋwɪspɚ
rear|名詞|後面|The parking lot is at the rear of the hotel.|停車場在飯店後面。|rɪr
menu|名詞|菜單|Could I see the menu, please?|可以給我看菜單嗎？|ˋmɛnju
species|名詞|物種|This species of bird is very rare.|這種鳥非常稀有。|ˋspiʃɪz
moon|名詞|月亮|The moon is very bright tonight.|今晚的月亮很亮。|mun
presumably|副詞|大概、想必|Presumably, he missed the bus.|他大概是沒趕上公車。|prɪˋzuməblɪ
bless|動詞|祝福、保佑|Bless you!|保重！（別人打噴嚏時說）|blɛs
airline|名詞|航空公司|Which airline are you flying with?|你搭哪家航空？|ˋɛrˏlaɪn
amendment|名詞|修正（案）|They made an amendment to the contract.|他們對合約做了修正。|əˋmɛndmənt
grandmother|名詞|祖母、外婆|My grandmother is ninety years old.|我奶奶九十歲。|ˋgrændˏmʌðɚ
jury|名詞|陪審團|The jury reached a decision.|陪審團做出了決定。|ˋdʒʊrɪ
cooperation|名詞|合作|Thank you for your cooperation.|謝謝您的合作。|koˏɑpəˋreʃən
civilian|名詞|平民|Many civilians were hurt in the war.|許多平民在戰爭中受傷。|səˋvɪljən
composition|名詞|作文、作品；組成|She wrote a composition about her family.|她寫了一篇關於家人的作文。|ˏkɑmpəˋzɪʃən
coin|名詞|硬幣|I found a coin on the street.|我在街上撿到一枚硬幣。|kɔɪn
regardless|副詞|不管、無論如何|We will go regardless of the weather.|不管天氣如何我們都會去。|rɪˋgɑrdlɪs
scan|動詞|掃描|Scan this code with your phone.|用手機掃描這個條碼。|skæn
bunch|名詞|一束、一群|He bought a bunch of flowers.|他買了一束花。|bʌntʃ
racial|形容詞|種族的|The film is about racial equality.|這部電影是關於種族平等。|ˋreʃəl
greet|動詞|問候、迎接|She greets every customer with a smile.|她用微笑迎接每位顧客。|grit
hopefully|副詞|希望|Hopefully, it won't rain tomorrow.|希望明天不會下雨。|ˋhopfəlɪ
sanction|名詞|制裁|The sanctions hurt the economy.|制裁傷害了經濟。|ˋsæŋkʃən
trick|名詞|把戲、訣竅|There is a trick to opening this door.|開這扇門有訣竅。|trɪk
paragraph|名詞|段落|Read the first paragraph aloud.|大聲念出第一段。|ˋpærəˏgræf
maker|名詞|製造者|I bought a new coffee maker.|我買了一台新的咖啡機。|ˋmekɚ
chocolate|名詞|巧克力|Would you like some chocolate?|你想吃點巧克力嗎？|ˋtʃɔkəlɪt
stimulate|動詞|刺激|Coffee stimulates the brain.|咖啡能刺激大腦。|ˋstɪmjəˏlet
belt|名詞|皮帶、帶子|Please fasten your seat belt.|請繫好安全帶。|bɛlt
potato|名詞|馬鈴薯|I'd like a baked potato.|我要一份烤馬鈴薯。|pəˋteˏto
narrative|名詞|敘述、故事|The narrative is easy to follow.|故事的敘述很容易懂。|ˋnærətɪv
tissue|名詞|面紙；（身體）組織|Can you pass me a tissue?|可以遞一張面紙給我嗎？|ˋtɪʃu
barely|副詞|勉強、幾乎不|I could barely stay awake.|我幾乎要睡著了。|ˋbɛrlɪ
invent|動詞|發明|Who invented the telephone?|誰發明了電話？|ɪnˋvɛnt
tourism|名詞|觀光業|Tourism is important to this island.|觀光業對這座島很重要。|ˋtʊrɪzəm
pro|名詞|職業選手、高手|He plays tennis like a pro.|他打網球像職業選手一樣。|pro
stair|名詞|樓梯|Take the stairs to the second floor.|走樓梯到二樓。|stɛr
hesitate|動詞|猶豫|Don't hesitate to ask me.|有問題儘管問我。|ˋhɛzəˏtet
shine|動詞|發光、照耀|The sun is going to shine today.|今天會出太陽。|ʃaɪn
motivation|名詞|動力|I have no motivation to study today.|我今天沒有動力讀書。|ˏmotəˋveʃən
romantic|形容詞|浪漫的|We had a romantic dinner.|我們吃了一頓浪漫的晚餐。|roˋmæntɪk
firmly|副詞|堅定地、牢牢地|Hold the rope firmly.|牢牢抓住繩子。|ˋfɝmlɪ
interior|名詞|內部|The interior of the car is clean.|車子內部很乾淨。|ɪnˋtɪrɪɚ
stomach|名詞|胃、肚子|My stomach hurts.|我肚子痛。|ˋstʌmək
nowhere|副詞|任何地方都沒有|There is nowhere to sit.|沒有地方可以坐。|ˋnoˏwɛr
pray|動詞|祈禱|I will pray for you.|我會為你祈禱。|pre
championship|名詞|錦標賽、冠軍|They won the national championship.|他們贏得了全國冠軍。|ˋtʃæmpɪənˏʃɪp
servant|名詞|僕人|The king had many servants.|國王有很多僕人。|ˋsɝvənt
immigrant|名詞|移民|My grandparents were immigrants.|我的祖父母是移民。|ˋɪməgrənt
excess|名詞|過量|An excess of sugar is bad for you.|過量的糖對你不好。|ɪkˋsɛs
complexity|名詞|複雜性|I didn't expect the complexity of this task.|我沒料到這項工作這麼複雜。|kəmˋplɛksətɪ
liability|名詞|責任（法律）；負債|The company accepted liability for the accident.|公司承擔了這起事故的責任。|ˏlaɪəˋbɪlətɪ
surprisingly|副詞|令人驚訝地|The exam was surprisingly easy.|考試出乎意料地簡單。|sɚˋpraɪzɪŋlɪ
extract|動詞|取出、提取|The dentist had to extract the tooth.|牙醫必須拔掉那顆牙。|ɪkˋstrækt
implementation|名詞|實施|The implementation of the plan took a year.|這項計畫花了一年實施。|ˏɪmpləmɛnˋteʃən
bias|名詞|偏見|The article shows a clear bias.|這篇文章有明顯的偏見。|ˋbaɪəs
differently|副詞|不同地|I would do it differently next time.|下次我會用不同的方式做。|ˋdɪfərəntlɪ
catalog|名詞|目錄|You can order from the catalog.|你可以從目錄上訂購。|ˋkætəˏlɔg
continuous|形容詞|連續不斷的|We had three days of continuous rain.|連續下了三天的雨。|kənˋtɪnjuəs
golden|形容詞|金色的|The dog has a golden coat.|這隻狗有金色的毛。|ˋgoldən
stamp|名詞|郵票；印章|I need a stamp for this letter.|這封信需要一張郵票。|stæmp
guideline|名詞|準則、指南|Please follow the safety guidelines.|請遵守安全準則。|ˋgaɪdˏlaɪn
envelope|名詞|信封|Write the address on the envelope.|把地址寫在信封上。|ˋɛnvəˏlop
knife|名詞|刀|Cut the bread with a knife.|用刀切麵包。|naɪf
biological|形容詞|生物的；親生的|She never met her biological father.|她從沒見過親生父親。|ˏbaɪəˋlɑdʒɪkəl
consume|動詞|消耗、食用|This car consumes a lot of gas.|這台車很耗油。|kənˋsum
luxury|名詞|奢侈（品）|A long vacation is a luxury for me.|長假對我來說是奢侈。|ˋlʌkʃərɪ
weekly|形容詞|每週的|We have a weekly meeting on Mondays.|我們每週一有週會。|ˋwiklɪ
wherever|連接詞|無論在哪裡|I take my phone wherever I go.|我去哪裡都帶著手機。|wɛrˋɛvɚ
bite|動詞|咬；（名詞）一口|Does your dog bite?|你的狗會咬人嗎？|baɪt
printer|名詞|印表機|The printer is out of paper.|印表機沒紙了。|ˋprɪntɚ
firstly|副詞|首先|Firstly, thank you all for coming.|首先，謝謝大家前來。|ˋfɝstlɪ
anxious|形容詞|焦慮的|I feel anxious before exams.|我考試前會焦慮。|ˋæŋkʃəs
adventure|名詞|冒險|Our trip was a great adventure.|我們的旅行是一場精彩的冒險。|ədˋvɛntʃɚ
fence|名詞|圍欄|The dog jumped over the fence.|狗跳過了圍欄。|fɛns
exhaust|動詞|使筋疲力盡；用盡|Long meetings exhaust me.|漫長的會議讓我筋疲力盡。|ɪgˋzɔst
attraction|名詞|景點；吸引力|This temple is a popular attraction.|這座廟是熱門景點。|əˋtrækʃən
ocean|名詞|海洋|I can see the ocean from my window.|我從窗戶看得到海。|ˋoʃən
quietly|副詞|安靜地|Please close the door quietly.|請輕輕關門。|ˋkwaɪətlɪ
castle|名詞|城堡|We visited an old castle.|我們參觀了一座古堡。|ˋkæsəl
veteran|名詞|老手；退伍軍人|He is a veteran teacher.|他是資深教師。|ˋvɛtərən
reflection|名詞|倒影；反思|I saw my reflection in the water.|我看到自己在水中的倒影。|rɪˋflɛkʃən
nerve|名詞|勇氣；神經|I didn't have the nerve to ask.|我沒有勇氣問。|nɝv
determination|名詞|決心|I admire your determination.|我佩服你的決心。|dɪˏtɝməˋneʃən
altogether|副詞|總共；完全|There are ten of us altogether.|我們總共十個人。|ˏɔltəˋgɛðɚ
fiction|名詞|小說、虛構|I mostly read fiction.|我大多讀小說。|ˋfɪkʃən
carpet|名詞|地毯|I spilled coffee on the carpet.|我把咖啡灑在地毯上了。|ˋkɑrpɪt
cluster|名詞|群、串|There is a cluster of shops near the station.|車站附近有一群商店。|ˋklʌstɚ
confusion|名詞|混亂、困惑|Sorry for the confusion.|抱歉造成混淆。|kənˋfjuʒən
hurry|動詞|趕快；（名詞）匆忙|Hurry up, we're late!|快點，我們遲到了！|ˋhɝɪ
logic|名詞|邏輯|I don't understand your logic.|我不懂你的邏輯。|ˋlɑdʒɪk
controversial|形容詞|有爭議的|It is a controversial topic.|這是有爭議的話題。|ˏkɑntrəˋvɝʃəl
raw|形容詞|生的、未加工的|I don't eat raw fish.|我不吃生魚。|rɔ
grammar|名詞|文法|English grammar is not easy.|英文文法不簡單。|ˋgræmɚ
revise|動詞|修改|Please revise your report.|請修改你的報告。|rɪˋvaɪz
hint|名詞|提示|Can you give me a hint?|可以給我一點提示嗎？|hɪnt
hook|名詞|鉤子|Hang your coat on the hook.|把外套掛在鉤子上。|hʊk
bell|名詞|鈴、鐘|The school bell rings at eight.|學校八點打鐘。|bɛl
liquid|名詞|液體|You can't take liquids on the plane.|你不能帶液體上飛機。|ˋlɪkwɪd
panic|動詞|驚慌；（名詞）恐慌|Don't panic. We have time.|別慌，我們還有時間。|ˋpænɪk
uncle|名詞|叔叔、伯伯、舅舅|My uncle taught me to fish.|我叔叔教我釣魚。|ˋʌŋkəl
rice|名詞|米、飯|We eat rice every day.|我們每天吃飯。|raɪs
slope|名詞|斜坡|The slope is too steep for bikes.|這個坡太陡，不能騎車。|slop
happiness|名詞|幸福|Money can't buy happiness.|錢買不到幸福。|ˋhæpɪnɪs
genuine|形容詞|真正的、真誠的|Is this bag genuine leather?|這個包包是真皮的嗎？|ˋdʒɛnjuɪn
vessel|名詞|船；容器|A fishing vessel entered the port.|一艘漁船進入港口。|ˋvɛsəl
verb|名詞|動詞|Every sentence needs a verb.|每個句子都需要動詞。|vɝb
reckon|動詞|認為、估計（口語）|I reckon it will rain soon.|我看快要下雨了。|ˋrɛkən
silly|形容詞|傻的、愚蠢的|Don't be silly.|別傻了。|ˋsɪlɪ
transportation|名詞|交通運輸|Public transportation is cheap here.|這裡的大眾運輸很便宜。|ˏtrænspɚˋteʃən
harbor|名詞|港口|The boats are in the harbor.|船都停在港口。|ˋhɑrbɚ
comedy|名詞|喜劇|Let's watch a comedy tonight.|今晚來看喜劇吧。|ˋkɑmədɪ
chase|動詞|追趕|My cat likes to chase birds.|我的貓喜歡追鳥。|tʃes
storage|名詞|儲存（空間）|My phone has no storage left.|我的手機沒有儲存空間了。|ˋstɔrɪdʒ
universe|名詞|宇宙|The universe is still expanding.|宇宙仍在擴張。|ˋjunəˏvɝs
horrible|形容詞|可怕的、糟糕的|The food was horrible.|食物難吃極了。|ˋhɔrəbəl
sheep|名詞|羊（綿羊）|There are sheep on the hill.|山坡上有羊。|ʃip
lover|名詞|愛好者；情人|She is a real animal lover.|她真的很愛動物。|ˋlʌvɚ
rat|名詞|老鼠（大）|I saw a rat behind the restaurant.|我在餐廳後面看到一隻老鼠。|ræt
portrait|名詞|肖像|There is a portrait of her on the wall.|牆上有一幅她的肖像。|ˋportret
innocent|形容詞|無辜的、天真的|The man said he was innocent.|那名男子說他是無辜的。|ˋɪnəsənt
substitute|名詞|代替品、代替者|You can use honey as a substitute for sugar.|你可以用蜂蜜代替糖。|ˋsʌbstəˏtut
supplement|名詞|補充品|I take a vitamin supplement.|我吃維他命補充品。|ˋsʌpləmənt
adjustment|名詞|調整|I made a small adjustment to the plan.|我對計畫做了小調整。|əˋdʒʌstmənt
reasonably|副詞|相當地、合理地|The food is good and reasonably cheap.|食物好吃而且相當便宜。|ˋrizənəblɪ
filter|名詞|濾網；（動詞）過濾|You should change the water filter.|你應該更換濾水器的濾心。|ˋfɪltɚ
flexible|形容詞|有彈性的|My working hours are flexible.|我的工作時間很彈性。|ˋflɛksəbəl
abstract|形容詞|抽象的|I don't understand abstract art.|我看不懂抽象藝術。|ˋæbstrækt
tent|名詞|帳篷|We slept in a tent.|我們睡在帳篷裡。|tɛnt
precise|形容詞|精確的|Please give me precise directions.|請給我精確的路線。|prɪˋsaɪs
distant|形容詞|遙遠的|He is a distant relative of mine.|他是我的遠房親戚。|ˋdɪstənt
stranger|名詞|陌生人|Don't talk to strangers.|不要和陌生人說話。|ˋstrendʒɚ
shade|名詞|陰涼處|Let's sit in the shade.|我們坐在陰涼處吧。|ʃed
grain|名詞|穀物、顆粒|Bread is made from grain.|麵包是用穀物做的。|gren
situate|動詞|使位於（be situated）|The hotel is situated near the lake.|飯店位於湖邊。|ˋsɪtʃuˏet
summarize|動詞|總結|Can you summarize the main points?|你可以總結重點嗎？|ˋsʌməˏraɪz
leap|動詞|跳躍|The cat can leap onto the roof.|貓可以跳上屋頂。|lip
snap|動詞|啪地折斷；厲聲說|The branch snapped in the wind.|樹枝在風中啪地斷了。|snæp
probability|名詞|機率|The probability of rain is high.|下雨的機率很高。|ˏprɑbəˋbɪlətɪ
leather|名詞|皮革|He wears a leather jacket.|他穿皮夾克。|ˋlɛðɚ
uncertainty|名詞|不確定|There is a lot of uncertainty about the future.|未來充滿不確定。|ʌnˋsɝtəntɪ
swear|動詞|發誓；罵髒話|I swear I didn't do it.|我發誓不是我做的。|swɛr
refugee|名詞|難民|The refugees need food and water.|難民需要食物和水。|ˏrɛfjʊˋdʒi
shore|名詞|岸|We walked along the shore.|我們沿著岸邊散步。|ʃɔr
monthly|形容詞|每月的|The monthly fee is ten dollars.|月費是十美元。|ˋmʌnθlɪ
comprise|動詞|包含、由…組成|The set comprises six cups.|這一組包含六個杯子。|kəmˋpraɪz
stir|動詞|攪拌|Stir the soup slowly.|慢慢攪拌湯。|stɝ
excitement|名詞|興奮|The children jumped with excitement.|孩子們興奮得跳起來。|ɪkˋsaɪtmənt
sigh|動詞|嘆氣；（名詞）嘆息|She sighed and closed the book.|她嘆了口氣，把書闔上。|saɪ
pregnancy|名詞|懷孕|She felt tired during her pregnancy.|她懷孕期間覺得很疲倦。|ˋprɛgnənsɪ
experimental|形容詞|實驗性的|This is an experimental treatment.|這是實驗性的治療。|ɪkˏspɛrɪˋmɛntəl
institutional|形容詞|機構的、制度的|The school needs institutional change.|這所學校需要制度上的改變。|ˏɪnstɪˋtuʃənəl
slice|名詞|一片|Would you like a slice of pizza?|你想來一片披薩嗎？|slaɪs
wander|動詞|閒逛、漫步|I like to wander around the old streets.|我喜歡在老街閒逛。|ˋwɑndɚ
empire|名詞|帝國|The book is about the Roman Empire.|這本書是關於羅馬帝國。|ˋɛmpaɪr
subsequently|副詞|隨後|He was hurt and subsequently left the team.|他受傷了，隨後離開了球隊。|ˋsʌbsəkwəntlɪ
gentle|形容詞|溫柔的、溫和的|Be gentle with the baby.|對寶寶要溫柔。|ˋdʒɛntəl
attendance|名詞|出席|Attendance at the meeting is required.|這場會議必須出席。|əˋtɛndəns
ownership|名詞|所有權|He took ownership of the house last year.|他去年取得房子的所有權。|ˋonɚˏʃɪp
qualification|名詞|資格、學歷|What qualifications do you have?|你有什麼資格？|ˏkwɑləfəˋkeʃən
suspend|動詞|暫停|They suspended the game because of rain.|他們因為下雨暫停比賽。|səˋspɛnd
functional|形容詞|實用的、能運作的|The kitchen is small but functional.|廚房雖小但很實用。|ˋfʌŋkʃənəl
voluntary|形容詞|自願的|Joining the club is voluntary.|參加社團是自願的。|ˋvɑlənˏtɛrɪ
pale|形容詞|蒼白的、淡的|You look pale. Are you okay?|你臉色蒼白，還好嗎？|pel
stain|名詞|汙漬|There is a coffee stain on my shirt.|我的襯衫上有咖啡漬。|sten
athlete|名詞|運動員|She is a professional athlete.|她是職業運動員。|ˋæθˏlit
organic|形容詞|有機的|I buy organic vegetables.|我買有機蔬菜。|ɔrˋgænɪk
tongue|名詞|舌頭|I burned my tongue on the soup.|我喝湯燙到舌頭。|tʌŋ
server|名詞|伺服器；服務生|The server is down.|伺服器當機了。|ˋsɝvɚ
structural|形容詞|結構的|The house has structural damage.|這間房子有結構上的損壞。|ˋstrʌktʃərəl
website|名詞|網站|Check our website for more information.|更多資訊請看我們的網站。|ˋwɛbˏsaɪt
fool|名詞|傻瓜；（動詞）愚弄|I felt like a fool.|我覺得自己像個傻瓜。|ful
alongside|介系詞|在…旁邊、與…一起|She works alongside her husband.|她和丈夫一起工作。|əˋlɔŋˏsaɪd
unite|動詞|團結、聯合|Music can unite people.|音樂能讓人們團結。|juˋnaɪt
gently|副詞|溫柔地、輕輕地|Wash your face gently.|輕輕地洗臉。|ˋdʒɛntlɪ
compute|動詞|計算|The app computes the total for you.|這個應用程式會幫你算出總數。|kəmˋpjut
wipe|動詞|擦|Please wipe the table.|請擦桌子。|waɪp
weird|形容詞|奇怪的|That's weird. My phone won't turn on.|真奇怪，我的手機開不了機。|wɪrd
gaze|動詞|凝視|She gazed out of the window.|她凝視著窗外。|gez
fade|動詞|褪色、逐漸消失|The colors will fade in the sun.|顏色在陽光下會褪色。|fed
cough|動詞|咳嗽；（名詞）咳嗽|I coughed all night.|我咳了一整晚。|kɔf
hypothesis|名詞|假說|We need to test this hypothesis.|我們需要驗證這個假說。|haɪˋpɑθəsɪs
royal|形容詞|皇家的|The royal family lives here.|皇室住在這裡。|ˋrɔɪəl
theoretical|形容詞|理論的|This is only a theoretical problem.|這只是理論上的問題。|ˏθɪəˋrɛtɪkəl
curtain|名詞|窗簾|Please open the curtains.|請拉開窗簾。|ˋkɝtən
mayor|名詞|市長|The mayor opened the new park.|市長為新公園揭幕。|ˋmeɚ
darkness|名詞|黑暗|I couldn't see anything in the darkness.|我在黑暗中什麼都看不見。|ˋdɑrknɪs
aunt|名詞|阿姨、姑姑、嬸嬸|My aunt makes the best cookies.|我阿姨做的餅乾最好吃。|ænt
tournament|名詞|錦標賽|Our school won the tennis tournament.|我們學校贏了網球錦標賽。|ˋtʊrnəmənt
registration|名詞|註冊、登記|Registration starts at nine.|九點開始報到。|ˏrɛdʒɪˋstreʃən
fragment|名詞|碎片|They found a fragment of an old cup.|他們發現了一塊古老杯子的碎片。|ˋfrægmənt
listener|名詞|聽眾、聆聽者|You are a good listener.|你很善於傾聽。|ˋlɪsənɚ
immigration|名詞|入境管理；移民|It took an hour to get through immigration.|通過入境檢查花了一小時。|ˏɪməˋgreʃən
tender|形容詞|嫩的；溫柔的|The meat is very tender.|這肉很嫩。|ˋtɛndɚ
density|名詞|密度|The city has a high population density.|這座城市的人口密度很高。|ˋdɛnsətɪ
ugly|形容詞|醜的|I think that building is ugly.|我覺得那棟建築很醜。|ˋʌglɪ
module|名詞|模組、單元|The course has six modules.|這門課有六個單元。|ˋmɑdʒul
faithfully|副詞|忠實地|He faithfully followed the instructions.|他忠實地照著指示做。|ˋfeθfəlɪ
autumn|名詞|秋天|The leaves turn red in autumn.|秋天樹葉會變紅。|ˋɔtəm
cheek|名詞|臉頰|She kissed him on the cheek.|她親了他的臉頰。|tʃik
attachment|名詞|附件；依戀|Please open the attachment.|請打開附件。|əˋtætʃmənt
holder|名詞|持有人；支架|The ticket holder can enter first.|持票人可以先入場。|ˋholdɚ
solar|形容詞|太陽的、太陽能的|Our house uses solar power.|我們家使用太陽能。|ˋsolɚ
grin|動詞|咧嘴笑|He grinned at me.|他對我咧嘴一笑。|grɪn
rose|名詞|玫瑰|He gave her a red rose.|他送她一朵紅玫瑰。|roz
noun|名詞|名詞|The word "dog" is a noun.|「狗」這個字是名詞。|naʊn
fortunate|形容詞|幸運的|I am fortunate to have good friends.|我很幸運有好朋友。|ˋfɔrtʃənɪt
alright|形容詞|還好的、可以的|Are you alright?|你還好嗎？|ɔlˋraɪt
lazy|形容詞|懶惰的|I feel lazy today.|我今天很懶散。|ˋlezɪ
hello|感嘆詞|哈囉、你好|Hello, may I speak to Mr. Chen?|你好，請問陳先生在嗎？|həˋlo
hunger|名詞|飢餓|Drinking water can reduce hunger.|喝水可以減少飢餓感。|ˋhʌŋgɚ
insure|動詞|投保|I need to insure my car.|我需要幫車子投保。|ɪnˋʃʊr
ashamed|形容詞|羞愧的|You have nothing to be ashamed of.|你沒有什麼好羞愧的。|əˋʃemd
found|動詞|創立|He wants to found his own school.|他想創辦自己的學校。|faʊnd
blog|名詞|部落格|She writes a blog about food.|她寫美食部落格。|blɔg
thirst|名詞|口渴|Water is the best thing for thirst.|水是最解渴的。|θɝst
`;
