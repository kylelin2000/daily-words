// 字表：一行一個字，依常用程度排列。
// 每行依序是：單字|詞性|中文|例句|例句中文|KK 音標|英文解釋。中文的「；」後面是其他常用的意思。
// 單字與順序來自 NGSL 1.2；英文解釋改作自 NGSL 官方簡易英文解釋；中文與例句由 AI 撰寫；音標改作自 CMU 發音辭典。
const TEXTS = `the|冠詞|這個、那個（指特定的）|Please close the door.|請把門關上。|ðə|used before a thing that both people know about
be|動詞|是、成為|I want to be a teacher.|我想當老師。|bi|used to say what someone or something is
and|連接詞|和、而且|I need bread and milk.|我需要麵包和牛奶。|ænd|used to join words or ideas
of|介系詞|…的|I'd like a cup of tea.|我想要一杯茶。|əv|used to show what something contains or belongs to
to|介系詞|到、向|I walk to work every day.|我每天走路去上班。|tu|in the direction of a place
a|冠詞|一個|I saw a dog in the park.|我在公園看到一隻狗。|ə|one (of something)
in|介系詞|在…裡面|The keys are in my bag.|鑰匙在我的包包裡。|ɪn|inside something
have|動詞|有；吃、喝|I have two sisters.|我有兩個姊妹。|hæv|to own, possess, or hold something
it|代名詞|它|I lost my pen. Have you seen it?|我的筆不見了，你有看到嗎？|ɪt|a thing that has been previously mentioned
you|代名詞|你、你們|Can I help you?|我可以幫你嗎？|ju|person someone is speaking or writing to
he|代名詞|他|He is my brother.|他是我哥哥。|hi|a boy or man already mentioned
for|介系詞|為了、給|This gift is for my mother.|這份禮物是給我媽媽的。|fɔr|meant to be given to or used by someone
they|代名詞|他們|They live next door.|他們住在隔壁。|ðe|used to refer to two or more people, animals, or things
not|副詞|不、沒有|I am not hungry.|我不餓。|nɑt|word indicating the negative of verbs, adjectives, etc
that|限定詞|那、那個|How much is that shirt?|那件襯衫多少錢？|ðæt|used to point to a person or thing not near you
we|代名詞|我們|We are ready to go.|我們準備好出發了。|wi|used to refer to the speaker and other people together
on|介系詞|在…上面|Your phone is on the table.|你的手機在桌上。|ɑn|located on the surface of something (e.g., a table or wall)
with|介系詞|和…一起；帶有|Do you want to come with me?|你想和我一起來嗎？|wɪð|in the same place as someone; having something
this|限定詞|這、這個|This cake is delicious.|這個蛋糕很好吃。|ðɪs|used to point to a person or thing near you
I|代名詞|我|My friend and I went hiking.|我和朋友去健行。|aɪ|the person who is speaking or writing
do|動詞|做|What do you do on weekends?|你週末都做什麼？|du|to act; to perform actions
as|介系詞|作為；如同|She works as a nurse.|她的工作是護理師。|æz|in the role or job of
at|介系詞|在（某地點或時間）|Let's meet at seven.|我們七點見。|æt|used to show an exact time or place
she|代名詞|她|She is my best friend.|她是我最好的朋友。|ʃi|female person or animal mentioned before
but|連接詞|但是|I called, but nobody answered.|我打了電話，但沒有人接。|bʌt|used before you say something different, opposite
from|介系詞|從、來自|I am from Taiwan.|我來自台灣。|frɑm|starting at a particular place, time, or level
by|介系詞|搭乘；由；在…旁邊|I go to school by bus.|我搭公車上學。|baɪ|using a way of travel; near
will|助動詞|將會|I will call you tonight.|我今晚會打電話給你。|wɪl|used with verbs to express the future
or|連接詞|或者|Would you like tea or coffee?|你想喝茶還是咖啡？|ɔr|used to link alternatives, to introduce another choice
say|動詞|說|What did you say?|你說什麼？|se|to use words to tell a message
go|動詞|去、走|I have to go now.|我現在得走了。|go|to move or travel to another place
so|連接詞|所以|I was tired, so I went to bed.|我累了，所以就去睡了。|so|for that reason
all|限定詞|全部的|All the shops are closed today.|今天所有的店都沒開。|ɔl|every one; the whole amount
if|連接詞|如果|Call me if you need help.|如果需要幫忙，打電話給我。|ɪf|introducing a condition for something to happen
one|數詞|一、一個|I only need one ticket.|我只需要一張票。|wʌn|number 1
would|助動詞|會、願意（較客氣）|What would you like to drink?|你想喝什麼？|wʊd|used to make an offer or request politely
about|介系詞|關於；大約|Tell me about your trip.|跟我說說你的旅行。|əˋbaʊt|of (a subject); concerning
can|助動詞|能、可以|Can you swim?|你會游泳嗎？|kæn|used to say that you are able to do something
which|代名詞|哪一個|Which color do you like?|你喜歡哪個顏色？|wɪtʃ|question word to ask about a person's choice
there|副詞|那裡；（there is）有|There is a bank near here.|這附近有一家銀行。|ðɛr|used to say that something exists; in that place
know|動詞|知道、認識|Do you know his name?|你知道他的名字嗎？|no|to have knowledge of things in your mind
more|限定詞|更多的|I need more time.|我需要更多時間。|mɔr|greater in amount, number, or size
get|動詞|得到、拿到|Did you get my message?|你有收到我的訊息嗎？|gɛt|to obtain, receive, or be given something
who|代名詞|誰|Who is that man?|那個男人是誰？|hu|used to ask what person
like|動詞|喜歡；（介系詞）像|I like your new hat.|我喜歡你的新帽子。|laɪk|to find something pleasing; to prefer something
when|副詞|什麼時候|When does the store open?|這家店什麼時候開？|wɛn|word you use to ask about the time or day
think|動詞|想、認為|I think it's a good idea.|我認為這是個好主意。|θɪŋk|to have an idea, opinion, or belief about something
make|動詞|做、製作|Let's make dinner together.|我們一起做晚餐吧。|mek|to create something by putting things together
time|名詞|時間；次數|What time is it?|現在幾點？|taɪm|something measured in minutes, hours, days, etc
see|動詞|看見；明白|I can't see without my glasses.|我不戴眼鏡就看不見。|si|to use your eyes to look at something
what|代名詞|什麼|What is your favorite food?|你最喜歡什麼食物？|wɑt|asking for information about someone or something
up|副詞|向上|Please stand up.|請站起來。|ʌp|toward a higher position
some|限定詞|一些|I bought some apples.|我買了一些蘋果。|sʌm|an amount or number that is not exact
other|形容詞|其他的|Do you have any other questions?|你還有其他問題嗎？|ˋʌðɚ|something else; not the first one
out|副詞|出去、在外|Let's eat out tonight.|我們今晚去外面吃吧。|aʊt|away from the inside or center
good|形容詞|好的|That was a good movie.|那是一部好電影。|gʊd|excellent; high quality
people|名詞|人們|Many people work from home now.|現在很多人在家工作。|ˋpipəl|more than one person; humans in general
year|名詞|年|I moved here last year.|我去年搬來這裡。|jɪr|a unit of time equal to 12 months
take|動詞|拿、帶；花費（時間）|Don't forget to take your umbrella.|別忘了帶你的傘。|tek|to pick up something and go away with it
no|限定詞|沒有；不|I have no idea.|我不知道。|no|not any
well|副詞|很好地|She speaks English well.|她英文說得很好。|wɛl|in a good way
because|連接詞|因為|I'm late because I missed the bus.|我遲到了，因為沒趕上公車。|bɪˋkɔz|for a reason
very|副詞|非常|The soup is very hot.|湯非常燙。|ˋvɛrɪ|used to make a word stronger
just|副詞|剛剛；只是|I just got home.|我剛到家。|dʒʌst|only; a short time ago
come|動詞|來|Can you come to my party?|你可以來我的派對嗎？|kʌm|to move toward a person or place
could|助動詞|可以（較客氣）；能夠|Could you open the window?|可以請你打開窗戶嗎？|kʊd|used to ask for something politely
work|動詞|工作；（機器）運作|I work in a small office.|我在一間小辦公室工作。|wɝk|to do a job to earn money
use|動詞|使用|Can I use your phone?|我可以用你的手機嗎？|juz|to do something with a thing for a purpose
than|連接詞|比|My brother is taller than me.|我弟弟比我高。|ðæn|used when comparing two things
now|副詞|現在|What are you doing now?|你現在在做什麼？|naʊ|at the present time or moment
then|副詞|然後；那時|Finish your homework, then you can play.|先寫完作業，然後就可以玩。|ðɛn|after that; next
also|副詞|也|She is a singer and also an actor.|她是歌手，也是演員。|ˋɔlso|in addition; too; in a similar way
into|介系詞|進入…裡面|He walked into the room.|他走進房間。|ˋɪntu|toward the inside of something
only|副詞|只有、僅僅|I only have five minutes.|我只有五分鐘。|ˋonlɪ|just one; just that amount or thing; not more than
look|動詞|看；看起來|Look at that beautiful bird.|你看那隻漂亮的鳥。|lʊk|to turn your eyes in a particular direction
want|動詞|想要|I want to go home.|我想回家。|wɑnt|to desire or wish for something; hope for a thing
give|動詞|給|Can you give me the salt?|可以把鹽拿給我嗎？|gɪv|to hand over or present something to someone
first|形容詞|第一的、最初的|This is my first day at work.|今天是我上班的第一天。|fɝst|coming before all others in time or place
new|形容詞|新的|I need a new pair of shoes.|我需要一雙新鞋。|nu|not old, recently born, built, or made
way|名詞|方法；路|Is there a better way to do this?|有更好的方法做這件事嗎？|we|how something is done
find|動詞|找到；發現|I can't find my keys.|我找不到鑰匙。|faɪnd|to discover something by looking for it
over|介系詞|在…上方；超過|The plane flew over our house.|飛機從我們家上方飛過。|ˋovɚ|above; across; more than; on the other side
any|限定詞|任何|Do you have any plans tonight?|你今晚有任何計畫嗎？|ˋɛnɪ|one (thing) of many; some (thing)
after|介系詞|在…之後|Let's go for a walk after dinner.|晚餐後去散步吧。|ˋæftɚ|later than something
day|名詞|天、日子|It was a long day.|今天真是漫長的一天。|de|a period of 24 hours
where|副詞|哪裡|Where is the restroom?|洗手間在哪裡？|wɛr|word you use to ask the location of something
thing|名詞|東西、事情|I have a few things to do.|我有幾件事要做。|θɪŋ|an object, event, or idea
most|限定詞|大多數的；最|Most stores open at ten.|大多數的店十點開門。|most|nearly all of something
should|助動詞|應該|You should see a doctor.|你應該去看醫生。|ʃʊd|used to indicate what is proper or reasonable
need|動詞|需要|I need some help.|我需要幫忙。|nid|to require something
much|限定詞|很多（不可數）|We don't have much time.|我們沒有很多時間。|mʌtʃ|a lot; large amount; a high degree of
right|形容詞|正確的；右邊的|You are right, and I was wrong.|你是對的，我錯了。|raɪt|correct; not wrong
how|副詞|如何、怎麼|How do I get to the station?|去車站要怎麼走？|haʊ|in what way something happens or is done
back|副詞|回來、向後；（名詞）背部|I'll be back in ten minutes.|我十分鐘後回來。|bæk|to the place where you were before
mean|動詞|意思是|What does this word mean?|這個字是什麼意思？|min|to have a certain sense or message
even|副詞|甚至、連|He didn't even say goodbye.|他連再見都沒說。|ˋivɪn|used to show that something is surprising
may|助動詞|可能；可以|It may rain this afternoon.|今天下午可能會下雨。|me|used to talk about what is possible
here|副詞|這裡|Please sign your name here.|請在這裡簽名。|hɪr|in, at, or to this position or place
many|限定詞|許多（可數）|How many children do you have?|你有幾個孩子？|ˋmɛnɪ|a large number of
such|限定詞|這樣的、如此|It was such a nice day.|那天天氣真好。|sʌtʃ|so great; of this kind
last|形容詞|上一個的；最後的|I saw her last week.|我上星期見到她。|læst|the one before this; coming after all others
child|名詞|孩子|The child is crying.|那個孩子在哭。|tʃaɪld|a young person
tell|動詞|告訴|Don't tell anyone my secret.|不要把我的祕密告訴任何人。|tɛl|to say or communicate information to someone
really|副詞|真的、非常|I really like this song.|我真的很喜歡這首歌。|ˋriəlɪ|very
call|動詞|打電話；稱呼|I'll call you later.|我晚點打電話給你。|kɔl|to phone someone
before|介系詞|在…之前|Wash your hands before dinner.|晚餐前要洗手。|bɪˋfɔr|earlier than something
company|名詞|公司|She works for a big company.|她在一家大公司上班。|ˋkʌmpənɪ|a business that sells things or provides services
through|介系詞|穿過、透過|We walked through the park.|我們走路穿過公園。|θru|from one side to the other
down|副詞|向下|Please sit down.|請坐下。|daʊn|toward a lower position
show|動詞|給…看、展示；（名詞）節目|Can you show me your photos?|可以給我看你的照片嗎？|ʃo|to let someone see something
life|名詞|生活、生命|Life in the city is busy.|城市的生活很忙碌。|laɪf|the way a person lives; being alive
man|名詞|男人|The man at the door is my uncle.|門口的男人是我叔叔。|mæn|an adult male human being
change|動詞|改變；（名詞）零錢|I need to change my plans.|我需要改變計畫。|tʃendʒ|to make or become different, or into something else
place|名詞|地方|This is a quiet place to study.|這是個適合讀書的安靜地方。|ples|an area, town, or building
long|形容詞|長的、久的|She has long hair.|她有一頭長髮。|lɔŋ|large distance from one end to the other
between|介系詞|在…之間|The bank is between two shops.|銀行在兩家店之間。|bɪˋtwin|in the space that separates two objects
feel|動詞|感覺、覺得|I feel much better today.|我今天覺得好多了。|fil|to have an emotion or sense something
too|副詞|太；也|This bag is too heavy.|這個包包太重了。|tu|more than is wanted or needed
still|副詞|仍然、還|Are you still at work?|你還在上班嗎？|stɪl|happening in the past and continuing into the present
problem|名詞|問題、麻煩|We have a problem with the computer.|電腦出了問題。|ˋprɑbləm|something difficult that causes trouble
write|動詞|寫|Write your answer on the paper.|把答案寫在紙上。|raɪt|to make letters and words on paper or a screen
same|形容詞|相同的|We go to the same school.|我們讀同一所學校。|sem|identical; not different
lot|名詞|很多（a lot of）|I have a lot of work today.|我今天有很多工作。|lɑt|a large number or amount
great|形容詞|很棒的；巨大的|We had a great time.|我們玩得很開心。|gret|very good; fantastic; wonderful
try|動詞|嘗試、努力|Try this soup. It's good.|試試這個湯，很好喝。|traɪ|to make an effort, to attempt to do something
leave|動詞|離開；留下|What time do you leave work?|你幾點下班？|liv|to go away from; depart
number|名詞|數字、號碼|What is your phone number?|你的電話號碼是多少？|ˋnʌmbɚ|a word or sign used to count
both|限定詞|兩者都|Both my parents are teachers.|我的父母都是老師。|boθ|used to refer to two things at the same time
own|形容詞|自己的；（動詞）擁有|I want my own room.|我想要自己的房間。|on|yours, his, hers, etc.; not belonging to another
part|名詞|部分|The best part of the trip was the food.|旅行中最棒的部分是食物。|pɑrt|some, but not all of a specific thing
point|名詞|重點、要點；（動詞）指向|I see your point.|我懂你的意思。|pɔɪnt|the main idea or meaning of something
little|形容詞|小的；少許的|They live in a little house.|他們住在一間小房子裡。|ˋlɪtəl|not great in size, amount, or degree; small
help|動詞|幫助|Can you help me with this box?|可以幫我搬這個箱子嗎？|hɛlp|to act to enable a person to do something; assist
ask|動詞|問、請求|Can I ask you a question?|我可以問你一個問題嗎？|æsk|to say to someone that you want something
meet|動詞|見面、認識|Nice to meet you.|很高興認識你。|mit|to see and talk to someone, often for the first time
start|動詞|開始|The movie starts at eight.|電影八點開始。|stɑrt|to begin
talk|動詞|談話、聊天|We need to talk.|我們需要談談。|tɔk|to say things or ideas to someone with words
something|代名詞|某件事、某樣東西|I want to tell you something.|我想告訴你一件事。|ˋsʌmθɪŋ|thing that is not yet known or named
put|動詞|放|Put the milk in the fridge.|把牛奶放進冰箱。|pʊt|to move or place a thing in a particular position
another|限定詞|另一個、再一個|Can I have another cup of coffee?|我可以再來一杯咖啡嗎？|əˋnʌðɚ|one more (thing); additional (thing)
become|動詞|變成、成為|He wants to become a doctor.|他想成為醫生。|bɪˋkʌm|to begin to be; grow to be; develop into
interest|名詞|興趣；利息|She has an interest in art.|她對藝術有興趣。|ˋɪntrɪst|the feeling of wanting to know more about something
country|名詞|國家；鄉下|Which country are you from?|你來自哪個國家？|ˋkʌntrɪ|an area of land that is controlled by a government
old|形容詞|老的、舊的|This is an old photo of me.|這是我的舊照片。|old|having existed for a long time, not young or new
each|限定詞|每一個|Each student has a book.|每個學生都有一本書。|itʃ|every one of two or more things
school|名詞|學校|My son walks to school.|我兒子走路上學。|skul|a building where you learn in classes with a teacher
late|形容詞|遲到的、晚的|Sorry, I'm late.|抱歉，我遲到了。|let|after the expected or right time
high|形容詞|高的|The price is too high.|價格太高了。|haɪ|far above the ground; large in amount
different|形容詞|不同的|We have different ideas.|我們有不同的想法。|ˋdɪfərənt|not of the same kind; unlike other things
off|副詞|關掉；離開|Turn off the lights, please.|請把燈關掉。|ɔf|not on; not working
next|形容詞|下一個的|See you next Monday.|下星期一見。|nɛkst|immediately after the previous one
end|名詞|結束、末端；（動詞）結束|I'll finish it by the end of the day.|我今天結束前會完成。|ɛnd|a point that marks the limit of something; finish
live|動詞|住、生活|Where do you live?|你住在哪裡？|lɪv|to have your home in a place
why|副詞|為什麼|Why are you laughing?|你為什麼在笑？|waɪ|for what reason or purpose
while|連接詞|當…的時候；然而|I listen to music while I cook.|我煮飯時會聽音樂。|waɪl|during the time that; at the same time
world|名詞|世界|She wants to travel around the world.|她想環遊世界。|wɝld|all the humans, events, activities on the earth
week|名詞|星期、週|I exercise three times a week.|我每週運動三次。|wik|a period of seven days
play|動詞|玩；演奏；打（球）|The children play outside every day.|孩子們每天在外面玩。|ple|to do or perform a game or sport
might|助動詞|可能、也許|I might be a little late.|我可能會晚一點到。|maɪt|used to express that something could happen
must|助動詞|必須；一定|You must stop at a red light.|紅燈時必須停下來。|mʌst|used to say that something is required or necessary
home|名詞|家|I stayed at home all day.|我整天待在家。|hom|a place where a person or a family lives
never|副詞|從不、從未|I have never been to Japan.|我從沒去過日本。|ˋnɛvɚ|not ever; not at any time
include|動詞|包括|Does the price include breakfast?|價格包含早餐嗎？|ɪnˋklud|to have something as a part
course|名詞|課程|I'm taking a cooking course.|我正在上烹飪課。|kɔrs|a set of lessons on a subject
house|名詞|房子|Their house has a big garden.|他們的房子有個大花園。|haʊs|a building where a family or person lives
report|名詞|報告；（動詞）回報|I have to finish this report today.|我今天必須完成這份報告。|rɪˋpɔrt|a written or spoken account of facts
group|名詞|團體、組|We work in a small group.|我們以小組方式工作。|grup|a number of people or things gathered together
case|名詞|情況、案例；盒子|In that case, I'll wait.|如果是那樣，我就等。|kes|an example or situation
woman|名詞|女人|That woman is my teacher.|那位女士是我的老師。|ˋwʊmən|an adult female human being
around|介系詞|在…周圍、環繞|There are trees around the house.|房子周圍有樹。|əˋraʊnd|located on every side, or along something
book|名詞|書；（動詞）預訂|I'm reading a good book.|我正在讀一本好書。|bʊk|pages with writing, put together for you to read
family|名詞|家庭、家人|My family lives in Tainan.|我的家人住在台南。|ˋfæməlɪ|a group of people related to each other
seem|動詞|似乎、看起來|You seem tired today.|你今天看起來很累。|sim|to appear to be something
let|動詞|讓|Let me help you.|讓我幫你。|lɛt|to not stop someone from doing something
again|副詞|再一次|Can you say that again?|可以再說一次嗎？|əˋgɛn|one more time, once more
kind|名詞|種類；（形容詞）親切的|What kind of music do you like?|你喜歡哪種音樂？|kaɪnd|a type of thing or person
keep|動詞|保持；保留|Please keep the door open.|請讓門開著。|kip|to have and continue to hold something
hear|動詞|聽見|Can you hear me?|你聽得到我說話嗎？|hɪr|to notice sound with your ears
system|名詞|系統|The new system is easy to use.|新系統很容易使用。|ˋsɪstəm|a set of organized, planned ideas that work together
every|限定詞|每一個|I drink coffee every morning.|我每天早上喝咖啡。|ˋɛvrɪ|each one of a group
question|名詞|問題|That's a good question.|這是個好問題。|ˋkwɛstʃən|something you ask to get information
during|介系詞|在…期間|Don't use your phone during the movie.|看電影時不要用手機。|ˋdʊrɪŋ|at some point in a period of time
always|副詞|總是|She is always on time.|她總是很準時。|ˋɔlwez|at all times; in every situation
big|形容詞|大的|They have a big dog.|他們有一隻大狗。|bɪg|large
set|動詞|設定；擺放；（名詞）一套|I set my alarm for six.|我把鬧鐘設在六點。|sɛt|to make a clock or machine ready to use
small|形容詞|小的|This shirt is too small.|這件襯衫太小了。|smɔl|little in size; not big
study|動詞|讀書、研究；（名詞）研究|I study English every night.|我每天晚上讀英文。|ˋstʌdɪ|to spend time learning about a subject
follow|動詞|跟隨；遵守|Please follow me.|請跟我來。|ˋfɑlo|to go after someone
begin|動詞|開始|Let's begin the meeting.|我們開始開會吧。|bɪˋgɪn|to do the first part of an action; to start
important|形容詞|重要的|This is an important email.|這是一封重要的電子郵件。|ɪmˋpɔrtənt|having a big effect or value
since|連接詞|自從；因為|I've known him since we were kids.|我從小就認識他。|sɪns|from a time in the past until now
run|動詞|跑；經營|I run in the park on Sundays.|我星期天在公園跑步。|rʌn|to move your legs faster than walking
under|介系詞|在…下面|The cat is under the bed.|貓在床底下。|ˋʌndɚ|in the same place as another thing, but lower
turn|動詞|轉、轉彎|Turn left at the next corner.|在下個轉角左轉。|tɝn|to change the direction of something (e.g., a car)
few|限定詞|很少的；（a few）幾個|I have a few questions.|我有幾個問題。|fju|not many; small in number
bring|動詞|帶來|Can you bring some drinks?|你可以帶一些飲料來嗎？|brɪŋ|to take something or someone with you to a place
early|副詞|早|I got up early this morning.|我今天早上很早起床。|ˋɝlɪ|before the usual or expected time
hand|名詞|手；（動詞）遞給|Hold my hand.|牽著我的手。|hænd|a body part at the end of a person's arm
state|名詞|狀態；州|The house is in a bad state.|這間房子的狀況很糟。|stet|the condition something is in
move|動詞|移動；搬家|Can you move your car?|可以移一下你的車嗎？|muv|to change the place of something
money|名詞|錢|I don't have enough money.|我的錢不夠。|ˋmʌnɪ|coins or notes we use to pay for things
fact|名詞|事實|The fact is that we need help.|事實上，我們需要幫忙。|fækt|something that is known or proved to be true
however|副詞|然而|I like the house. However, it is too small.|我喜歡這間房子，然而它太小了。|haʊˋɛvɚ|but; used to add something different
area|名詞|地區、區域|This is a quiet area.|這是個安靜的地區。|ˋɛrɪə|a specific section or space; part of a region
provide|動詞|提供|The hotel provides free breakfast.|飯店提供免費早餐。|prəˋvaɪd|to make available; to supply for use
name|名詞|名字；（動詞）命名|What is your name?|你叫什麼名字？|nem|what something or someone is called
read|動詞|閱讀|I read before I go to sleep.|我睡前會看書。|rid|to look at writing and understand it
friend|名詞|朋友|She is an old friend of mine.|她是我的老朋友。|frɛnd|a person who you like and enjoy being with
month|名詞|月|I pay the rent every month.|我每個月付房租。|mʌnθ|one of the 12 parts of a year
large|形容詞|大的|I'd like a large coffee, please.|請給我一杯大杯咖啡。|lɑrdʒ|big in size or amount
business|名詞|生意、商業|He started his own business.|他自己開始做生意。|ˋbɪznɪs|the work of making, buying, or selling things
without|介系詞|沒有|I can't live without coffee.|沒有咖啡我活不下去。|wɪðˋaʊt|not having or using something
information|名詞|資訊|Where can I get more information?|哪裡可以得到更多資訊？|ˏɪnfɚˋmeʃən|collection of facts and details about something
open|動詞|打開；（形容詞）開著的|Can you open this bottle?|你可以打開這個瓶子嗎？|ˋopən|to move something so that it is not closed
order|動詞|點餐、訂購；（名詞）順序|Are you ready to order?|你準備好點餐了嗎？|ˋɔrdɚ|to ask for something you want to buy (e.g., a meal)
government|名詞|政府|The government built a new hospital.|政府蓋了一間新醫院。|ˋgʌvɚnmənt|the people who rule a country
word|名詞|單字、話|How do you spell this word?|這個字怎麼拼？|wɝd|a unit of language that has a meaning
issue|名詞|議題、問題|This is a serious issue.|這是個嚴重的問題。|ˋɪʃu|an important topic or problem
market|名詞|市場|I buy vegetables at the market.|我在市場買菜。|ˋmɑrkɪt|a place where people buy and sell goods
pay|動詞|付錢；（名詞）薪水|Can I pay by card?|我可以刷卡嗎？|pe|to give money for goods or work done
build|動詞|建造|They want to build a new bridge.|他們想蓋一座新橋。|bɪld|to make something by putting parts together
hold|動詞|拿著、握住；舉辦|Can you hold my bag for a minute?|可以幫我拿一下包包嗎？|hold|to use hands or arms to carry or keep something
service|名詞|服務|The service here is excellent.|這裡的服務很棒。|ˋsɝvɪs|the help given to customers
against|介系詞|反對；靠著|Are you for or against the plan?|你贊成還是反對這個計畫？|əˋgɛnst|in opposition to; disagreeing with
believe|動詞|相信|I don't believe his story.|我不相信他說的事。|bɪˋliv|to think or accept that something is true
second|形容詞|第二的；（名詞）秒|This is my second visit here.|這是我第二次來這裡。|ˋsɛkənd|2nd; the one following first
though|連接詞|雖然|Though it was raining, we went out.|雖然在下雨，我們還是出門了。|ðo|although, despite the fact that
yes|感嘆詞|是、好|Yes, I'd love to come.|好，我很想去。|jɛs|way to say you agree or will do something
love|動詞|愛、很喜歡；（名詞）愛|I love this song.|我好喜歡這首歌。|lʌv|to like someone or something very much
increase|動詞|增加；（名詞）增加|The company will increase prices next month.|公司下個月會漲價。|ɪnˋkris|to become or make larger
job|名詞|工作、職業|She is looking for a job.|她正在找工作。|dʒɑb|regular work of earning money
plan|名詞|計畫；（動詞）計畫|What's your plan for the weekend?|你週末有什麼計畫？|plæn|a set of actions you intend to do
result|名詞|結果|I'm waiting for the test results.|我在等檢查結果。|rɪˋzʌlt|something that happens because of something else
away|副詞|離開、遠離|The station is two miles away.|車站在兩英里外。|əˋwe|not here; far from here; in a different direction
example|名詞|例子|Can you give me an example?|你可以給我一個例子嗎？|ɪgˋzæmpəl|one thing that shows what a group is like
happen|動詞|發生|What will happen next?|接下來會發生什麼事？|ˋhæpən|to take place or occur
offer|動詞|提供、主動提出；（名詞）提議|He offered me a ride home.|他主動說要載我回家。|ˋɔfɚ|to say you will give or do something
young|形容詞|年輕的|They have two young children.|他們有兩個年幼的孩子。|jʌŋ|at an early stage of existence; not mature
close|動詞|關上；（形容詞）近的|Please close the window.|請關上窗戶。|kloz|to shut something
program|名詞|節目；程式；計畫|This is my favorite TV program.|這是我最喜歡的電視節目。|ˋprogræm|a show on TV or radio
lead|動詞|帶領；導致|Who will lead the team?|誰會帶領這個團隊？|lid|to show the way or guide others
buy|動詞|買|I want to buy a new phone.|我想買一支新手機。|baɪ|to get something by paying money for it
understand|動詞|理解、懂|I don't understand this question.|我不懂這個問題。|ˏʌndɚˋstænd|to know the meaning of language, what someone says
thank|動詞|感謝|I want to thank you for your help.|我想謝謝你的幫忙。|θæŋk|to tell someone you are grateful to them
far|副詞|遠|How far is it to the airport?|到機場有多遠？|fɑr|a long way away
today|副詞|今天|What are you going to do today?|你今天要做什麼？|təˋde|on this day
hour|名詞|小時|The flight takes three hours.|這趟飛行要三個小時。|aʊr|60 minutes
student|名詞|學生|He is a student at this school.|他是這所學校的學生。|ˋstudənt|a person studying at school
face|名詞|臉；（動詞）面對|Wash your face before bed.|睡前要洗臉。|fes|the front part of the head
hope|動詞|希望；（名詞）希望|I hope you feel better soon.|希望你快點好起來。|hop|to want something to happen
idea|名詞|主意、想法|That's a great idea.|那是個好主意。|aɪˋdiə|belief, thought, suggestion, opinion, or plan
cost|動詞|花費（錢）；（名詞）費用|How much does this cost?|這個多少錢？|kɔst|to have a price of a certain amount
less|限定詞|較少的|I should eat less sugar.|我應該少吃糖。|lɛs|smaller in amount or degree
room|名詞|房間；空間|I'd like a room for two nights.|我想訂一個房間住兩晚。|rum|a part of building enclosed by walls (e.g., kitchen)
until|介系詞|直到|The shop is open until ten.|這家店開到十點。|ənˋtɪl|up to a certain time
reason|名詞|理由、原因|Is there a reason you're late?|你遲到有什麼原因嗎？|ˋrizən|the explanation for why something occurred or was done
form|名詞|表格；形式；（動詞）形成|Please fill out this form.|請填寫這張表格。|fɔrm|a paper with spaces to write information
spend|動詞|花（錢、時間）|I spend too much time on my phone.|我花太多時間在手機上。|spɛnd|to use money or time
head|名詞|頭；負責人|I hit my head on the door.|我的頭撞到門。|hɛd|the top part of your body with eyes and a mouth
car|名詞|車|I left my bag in the car.|我把包包留在車上了。|kɑr|a road vehicle with an engine and four wheels
learn|動詞|學習|I want to learn how to cook.|我想學做菜。|lɝn|to get knowledge or skills by study or experience
level|名詞|程度、水準|What is your English level?|你的英文程度如何？|ˋlɛvəl|how good someone is; an amount or height
person|名詞|人|She is a very kind person.|她是個很親切的人。|ˋpɝsən|a man, woman, or child
experience|名詞|經驗|Do you have any experience in sales?|你有任何銷售經驗嗎？|ɪkˋspɪrɪəns|knowledge you get by doing things
once|副詞|一次；曾經|I go to the gym once a week.|我每週去一次健身房。|wʌns|one time; one instance
member|名詞|成員、會員|Are you a member of this club?|你是這個俱樂部的會員嗎？|ˋmɛmbɚ|a person or thing belonging to a group or team
enough|限定詞|足夠的|We have enough food for everyone.|我們的食物夠所有人吃。|ɪˋnʌf|equal to what is needed; as much as required
bad|形容詞|壞的、不好的|I had a bad dream last night.|我昨晚做了惡夢。|bæd|not good; wrong
city|名詞|城市|Taipei is a busy city.|台北是個繁忙的城市。|ˋsətɪ|a large town with many people
night|名詞|夜晚|I couldn't sleep last night.|我昨晚睡不著。|naɪt|the time when sun does not shine
able|形容詞|能夠的|Will you be able to come tomorrow?|你明天能來嗎？|ˋebəl|having the power or skill to do something
support|動詞|支持；（名詞）支持|My parents support my decision.|我的父母支持我的決定。|səˋpɔrt|to help or agree with someone
whether|連接詞|是否|I don't know whether he is coming.|我不知道他是否會來。|ˋwɛðɚ|if something will happen or not
line|名詞|線；隊伍|There is a long line at the bank.|銀行排了很長的隊伍。|laɪn|a row of people waiting; a long, thin mark
present|名詞|禮物；（形容詞）目前的|I got a birthday present from him.|我收到他送的生日禮物。|ˋprɛzənt|a gift; something you give to someone
side|名詞|邊、側面|The store is on the other side of the street.|那家店在街道的另一邊。|saɪd|one part of something, such as left or right
quite|副詞|相當|The test was quite easy.|考試相當簡單。|kwaɪt|fairly; to some degree
although|連接詞|雖然|Although he is rich, he lives simply.|雖然他很有錢，但過得很簡單。|ɔlˋðo|despite the fact that; however
sure|形容詞|確定的|Are you sure about that?|你確定嗎？|ʃʊr|having no doubts about something
term|名詞|學期；用語；條款|The new term starts in September.|新學期九月開始。|tɝm|a part of the school year
least|限定詞|最少的；（at least）至少|You need at least two hours.|你至少需要兩個小時。|list|the smallest amount
age|名詞|年齡|We are the same age.|我們同年。|edʒ|number of years a person has lived (also of things)
low|形容詞|低的|The price is surprisingly low.|價格低得令人驚訝。|lo|not high; being near the ground, or bottom
speak|動詞|說（語言）、說話|Do you speak English?|你會說英文嗎？|spik|to use words to tell information, express thoughts
within|介系詞|在…之內|I'll reply within two days.|我會在兩天內回覆。|wɪˋðɪn|before the end of a time; inside
process|名詞|過程、程序|Learning a language is a slow process.|學語言是個緩慢的過程。|ˋprɑsɛs|a set of steps that leads to a result
public|形容詞|公共的、公開的|I usually use public transport.|我通常搭大眾運輸。|ˋpʌblɪk|open to or used by all people
often|副詞|常常|How often do you exercise?|你多常運動？|ˋɔfən|many times, frequently, on many occasions
train|名詞|火車；（動詞）訓練|The train leaves at nine.|火車九點開。|tren|a vehicle that carries people and runs on rails
possible|形容詞|可能的|Is it possible to change the date?|有可能改日期嗎？|ˋpɑsəbəl|having a chance of happening, or being true
actually|副詞|其實、事實上|Actually, I don't like coffee.|其實我不喜歡咖啡。|ˋæktʃuəlɪ|used to say what is really true
rather|副詞|相當；寧願|It's rather cold in here.|這裡面相當冷。|ˋræðɚ|fairly; to some degree
view|名詞|景色；看法|The room has a view of the sea.|這個房間看得到海。|vju|what you can see from a place
together|副詞|一起|Let's have lunch together.|我們一起吃午餐吧。|təˋgɛðɚ|with each other
consider|動詞|考慮；認為|Please consider my offer.|請考慮我的提議。|kənˋsɪdɚ|to think carefully about something
price|名詞|價格|The price includes tax.|價格含稅。|praɪs|the amount of money you pay for something
parent|名詞|父親或母親|Every parent worries about their child.|每個父母都會擔心孩子。|ˋpɛrənt|a person's mother or father
hard|形容詞|困難的；硬的；（副詞）努力地|This question is hard.|這個問題很難。|hɑrd|difficult to do or understand
party|名詞|派對；政黨|We're having a party on Saturday.|我們星期六要辦派對。|ˋpɑrtɪ|a social event often with food, drinks, and dancing
local|形容詞|當地的|I want to try the local food.|我想嚐嚐當地的食物。|ˋlokəl|of the area near you or being talked about
control|動詞|控制；（名詞）控制|I can't control the volume.|我沒辦法控制音量。|kənˋtrol|to direct or influence the behavior of something
already|副詞|已經|I have already eaten.|我已經吃過了。|ɔlˋrɛdɪ|before now
concern|名詞|擔心、關心的事|Thank you for your concern.|謝謝你的關心。|kənˋsɝn|a feeling of worry or anxiety
product|名詞|產品|Our new product is selling well.|我們的新產品賣得很好。|ˋprɑdəkt|an item that can be bought
lose|動詞|失去、弄丟；輸|Don't lose your ticket.|別弄丟你的票。|luz|to be unable to find something you once had
story|名詞|故事|Tell me a story.|說個故事給我聽。|ˋstɔrɪ|an account or description of how something happened
almost|副詞|幾乎、差不多|Dinner is almost ready.|晚餐快好了。|ˋɔlˏmost|only a little less than, nearly, not quite
continue|動詞|繼續|Let's continue after lunch.|我們午餐後再繼續。|kənˋtɪnju|to do something without stopping, or after pausing
stand|動詞|站；忍受|We had to stand on the train.|我們在火車上只能站著。|stænd|to be upright; not be sitting or lying down
whole|形容詞|整個的|He ate the whole pizza.|他吃掉了整個披薩。|hol|complete or full; all of
yet|副詞|還（沒）|I haven't finished yet.|我還沒做完。|jɛt|until now; up to the present
rate|名詞|比率；費率|The interest rate is going up.|利率正在上升。|ret|how much or how fast, given as a number
care|動詞|在乎；（名詞）照顧|I don't care what they think.|我不在乎他們怎麼想。|kɛr|to feel that something is important
expect|動詞|預期、期待|I didn't expect to see you here.|我沒想到會在這裡見到你。|ɪkˋspɛkt|to believe something is probably going to happen
effect|名詞|效果、影響|The medicine had no effect.|這個藥沒有效果。|ɪˋfɛkt|a change brought about by a cause; result
sort|名詞|種類；（動詞）分類|What sort of food do you like?|你喜歡哪一類的食物？|sɔrt|a group or class of similar things or people
ever|副詞|曾經|Have you ever been to London?|你去過倫敦嗎？|ˋɛvɚ|at any time
anything|代名詞|任何事物|Do you need anything from the store?|你需要我從店裡買什麼嗎？|ˋɛnɪˏθɪŋ|a thing of any kind
cause|動詞|造成；（名詞）原因|Smoking can cause many diseases.|抽菸會造成許多疾病。|kɔz|to make something happen; create effect or result
fall|動詞|掉落、跌倒；（名詞）秋天|Be careful not to fall.|小心別跌倒。|fɔl|to drop down to the ground
deal|動詞|處理（deal with）；（名詞）交易|I'll deal with it tomorrow.|我明天會處理這件事。|dil|to do what is needed about a problem
water|名詞|水|Can I have a glass of water?|可以給我一杯水嗎？|ˋwɔtɚ|clear liquid that forms the seas, rivers, and rain
send|動詞|寄、傳送|Please send me the address.|請把地址傳給我。|sɛnd|to make something go to another place
allow|動詞|允許|Pets are not allowed here.|這裡不允許帶寵物。|əˋlaʊ|to let or permit someone do something
soon|副詞|不久、很快|I'll be back soon.|我很快就回來。|sun|at a time not long from now
watch|動詞|觀看；（名詞）手錶|We watch TV after dinner.|我們晚餐後看電視。|wɑtʃ|to look at something for a time
base|名詞|基礎、底部；（動詞）以…為根據|The lamp has a heavy base.|這盞燈的底座很重。|bes|the lowest part that supports something
probably|副詞|很可能|She is probably at home.|她很可能在家。|ˋprɑbəblɪ|likely to happen or be true
suggest|動詞|建議|Can you suggest a good restaurant?|你可以推薦一家好餐廳嗎？|səˋdʒɛst|to mention something that could be done; propose
past|名詞|過去；（介系詞）經過|Don't worry about the past.|不要擔心過去的事。|pæst|the time that existed before now (e.g., long ago)
power|名詞|力量、權力；電力|The power went out last night.|昨晚停電了。|ˋpaʊɚ|energy or electricity; control over others
test|名詞|測驗、檢查；（動詞）測試|I have a math test tomorrow.|我明天有數學考試。|tɛst|examination; questions to measure knowledge
visit|動詞|拜訪、參觀|I visit my grandmother every week.|我每週去看奶奶。|ˋvɪzɪt|to go to see a person or place
center|名詞|中心|The shop is in the center of town.|這家店在市中心。|ˋsɛntɚ|a place in the middle of something
grow|動詞|成長、種植|Children grow so fast.|孩子長得好快。|gro|to develop and become bigger or taller over time
nothing|代名詞|沒有東西、沒事|There is nothing in the fridge.|冰箱裡什麼都沒有。|ˋnʌθɪŋ|not anything, not a single thing
return|動詞|歸還、返回|I need to return this book.|我需要還這本書。|rɪˋtɝn|to give or take something back
mother|名詞|母親|My mother is a good cook.|我媽媽很會煮飯。|ˋmʌðɚ|a female who has a child or children
walk|動詞|走路；（名詞）散步|I walk my dog every evening.|我每天傍晚遛狗。|wɔk|to move on foot
matter|動詞|重要、有關係；（名詞）事情|It doesn't matter.|沒關係。|ˋmætɚ|to be important
mind|動詞|介意；（名詞）心思|Do you mind if I sit here?|你介意我坐這裡嗎？|maɪnd|to feel unhappy about something
value|名詞|價值|This ring has great value to me.|這枚戒指對我很有價值。|ˋvælju|how useful or important something is
office|名詞|辦公室|I'll be in the office until six.|我會在辦公室待到六點。|ˋɔfɪs|a room or building where people work
record|名詞|紀錄；（動詞）記錄、錄下|Keep a record of your spending.|記錄你的花費。|ˋrɛkɚd|a written account of facts
stay|動詞|停留、待著|How long will you stay here?|你會在這裡待多久？|ste|to remain in a place
force|動詞|強迫；（名詞）力量|You can't force him to eat.|你不能強迫他吃。|fɔrs|to make someone do something they don't want to do
stop|動詞|停止；（名詞）站牌|Please stop talking.|請不要再說話了。|stɑp|to finish moving or to come to an end
several|限定詞|好幾個|I called you several times.|我打了好幾次電話給你。|ˋsɛvərəl|more than two but not many
light|名詞|光、燈；（形容詞）輕的|Turn on the light, please.|請開燈。|laɪt|what lets you see; a lamp
develop|動詞|發展、開發|We need to develop new skills.|我們需要培養新技能。|dɪˋvɛləp|to grow bigger, more complex, or more advanced
remember|動詞|記得|I can't remember her name.|我想不起她的名字。|rɪˋmɛmbɚ|to keep something in your mind; not forget
bit|名詞|一點點（a bit）|I'm a bit tired.|我有點累。|bɪt|a small piece of something
share|動詞|分享、共用|Let's share a dessert.|我們分一份甜點吧。|ʃɛr|to use or have something with others
real|形容詞|真的、真實的|Is this bag made of real leather?|這個包包是真皮的嗎？|ril|actually existing or happening, not imagined
answer|動詞|回答；（名詞）答案|Please answer my question.|請回答我的問題。|ˋænsɚ|to say something back to a question
sit|動詞|坐|Can I sit next to you?|我可以坐你旁邊嗎？|sɪt|to be in a resting position on a chair
figure|名詞|數字；人物；（figure out）想出|The sales figures look good.|銷售數字看起來不錯。|ˋfɪgjɚ|a number
letter|名詞|信；字母|I got a letter from my old teacher.|我收到以前老師寫的信。|ˋlɛtɚ|a message you put in an envelope and send by post
decide|動詞|決定|I can't decide what to wear.|我無法決定要穿什麼。|dɪˋsaɪd|to make a choice after thinking
language|名詞|語言|How many languages can you speak?|你會說幾種語言？|ˋlæŋgwɪdʒ|words or signs used to communicate messages
subject|名詞|科目；主題|Math was my favorite subject.|數學是我最喜歡的科目。|ˋsʌbdʒɪkt|something you study at school; a topic
class|名詞|課、班級|My class starts at nine.|我的課九點開始。|klæs|a time when students are taught together
development|名詞|發展、開發|Sleep is important for a child's development.|睡眠對孩子的發展很重要。|dɪˋvɛləpmənt|the act or process of growing bigger or more advanced
town|名詞|城鎮|I grew up in a small town.|我在小鎮長大。|taʊn|a small city
half|名詞|一半|Cut the apple in half.|把蘋果切成兩半。|hæf|one of two equal parts
minute|名詞|分鐘|Wait a minute, please.|請等一下。|ˋmɪnɪt|a unit of time equal to 60 seconds
food|名詞|食物|The food here is really good.|這裡的食物很好吃。|fud|what people and animals eat to live
break|動詞|打破、弄壞；（名詞）休息|Be careful not to break the glass.|小心別打破玻璃杯。|brek|to separate into pieces by force, or by dropping
clear|形容詞|清楚的；（動詞）清除|Your explanation was very clear.|你的解釋很清楚。|klɪr|easy to understand; well-explained; obvious
future|名詞|未來|What do you want to do in the future?|你未來想做什麼？|ˋfjutʃɚ|time that is to come after the present
either|限定詞|兩者之一；也（不）|You can take either road.|兩條路你走哪一條都可以。|ˋiðɚ|one of two (used when there is a choice of two)
ago|副詞|…之前|We met ten years ago.|我們十年前認識的。|əˋgo|at a specified length of time in the past
per|介系詞|每一|It costs ten dollars per person.|每人十美元。|pɝ|for each; during each
remain|動詞|保持、仍然是|Please remain seated.|請繼續坐著。|rɪˋmen|to stay in the same place or condition
top|名詞|頂端|Write your name at the top of the page.|在頁面最上方寫你的名字。|tɑp|highest or upper part or point of something
among|介系詞|在…之中|She was sitting among her friends.|她坐在朋友之中。|əˋmʌŋ|in the middle of; surrounded by
win|動詞|贏|Who do you think will win?|你覺得誰會贏？|wɪn|to succeed in a game or contest
color|名詞|顏色|What color is your car?|你的車是什麼顏色？|ˋkʌlɚ|red, blue, green, etc.
involve|動詞|包含、牽涉|The job involves a lot of travel.|這份工作需要常常出差。|ɪnˋvɑlv|to have or be included as a part of something
reach|動詞|到達；伸手搆到|We will reach the hotel by noon.|我們中午前會到飯店。|ritʃ|to come to or arrive at a goal or destination
social|形容詞|社會的、社交的|He has a busy social life.|他的社交生活很忙碌。|ˋsoʃəl|about meeting people and spending time with them
period|名詞|時期、一段時間|It was a difficult period for us.|那是我們的一段艱難時期。|ˋpɪrɪəd|a set amount of time during which events take place
across|介系詞|橫越、在…對面|The bank is across the street.|銀行在對街。|əˋkrɔs|from one side to the other of something
note|名詞|筆記、便條；（動詞）注意|I left a note on your desk.|我在你桌上留了便條。|not|a short message that you write
history|名詞|歷史|I love reading about history.|我喜歡閱讀歷史。|ˋhɪstərɪ|the study of things that happened in the past
create|動詞|創造|We want to create more jobs.|我們想創造更多工作機會。|krɪˋet|to make, cause, or bring into existence
drive|動詞|開車|Can you drive me to the station?|你可以開車載我去車站嗎？|draɪv|to control a vehicle so that it moves somewhere
along|介系詞|沿著|We walked along the river.|我們沿著河邊散步。|əˋlɔŋ|from one part toward the other end of
type|名詞|類型；（動詞）打字|What type of music do you play?|你演奏哪種類型的音樂？|taɪp|a group of things or people sharing common features
sound|名詞|聲音；（動詞）聽起來|What's that sound?|那是什麼聲音？|saʊnd|something you can hear
eye|名詞|眼睛|Something is in my eye.|有東西跑進我的眼睛。|aɪ|a part of the body that you see with
music|名詞|音樂|What music do you listen to?|你聽什麼音樂？|ˋmjuzɪk|sounds that are sung or played to give pleasure
game|名詞|遊戲、比賽|Let's play a game.|我們來玩遊戲吧。|gem|an activity with rules that people play to have fun
political|形容詞|政治的|They have different political views.|他們的政治觀點不同。|pəˋlɪtɪkəl|concerning government or public affairs
free|形容詞|免費的；有空的；自由的|Are you free this evening?|你今天傍晚有空嗎？|fri|not busy; costing no money
receive|動詞|收到|Did you receive my email?|你有收到我的電子郵件嗎？|rɪˋsiv|to get something given or sent to you
moment|名詞|片刻、時刻|Just a moment, please.|請稍等一下。|ˋmomənt|a very short period of time
sale|名詞|銷售；特賣|These shoes are on sale.|這雙鞋正在特價。|sel|a time when things cost less; selling
policy|名詞|政策、規定|What is your return policy?|你們的退貨規定是什麼？|ˋpɑləsɪ|a set of rules or plans
further|副詞|更遠、進一步|I can't walk any further.|我再也走不動了。|ˋfɝðɚ|to a greater distance
body|名詞|身體|Swimming is good for your body.|游泳對身體很好。|ˋbɑdɪ|a person's physical self
require|動詞|需要、要求|This job requires good English.|這份工作需要良好的英文。|rɪˋkwaɪr|to need something, to make it necessary
wait|動詞|等待|I'll wait for you outside.|我會在外面等你。|wet|to spend time until an expected thing happens
general|形容詞|一般的、大致的|He gave me some general advice.|他給我一些大方向的建議。|ˋdʒɛnərəl|not detailed; about the whole thing
appear|動詞|出現；似乎|A message will appear on the screen.|螢幕上會出現一則訊息。|əˋpɪr|to be seen, become visible; come into sight
toward|介系詞|朝向|She walked toward the door.|她朝門口走去。|təˋwɔrd|facing or moving in the direction of something
team|名詞|團隊、隊伍|Our team won the game.|我們隊贏了比賽。|tim|a group of people working on a task together
easy|形容詞|容易的|This recipe is very easy.|這個食譜很簡單。|ˋizɪ|not hard to do; not difficult
individual|形容詞|個別的；（名詞）個人|Each child needs individual attention.|每個孩子都需要個別的關注。|ˏɪndəˋvɪdʒuəl|for or about one person or thing
full|形容詞|滿的；吃飽的|I'm full, thank you.|我吃飽了，謝謝。|fʊl|containing or holding as much as possible
black|形容詞|黑色的|He always wears a black coat.|他總是穿一件黑色外套。|blæk|color of the sky on a dark night
sense|名詞|感覺；道理|Does this make sense?|這樣說得通嗎？|sɛns|a meaning; one way the body feels things
perhaps|副詞|也許|Perhaps we should leave now.|也許我們現在該走了。|pɚˋhæps|possibly, but not certainly; maybe
add|動詞|增加、加上|Add some salt to the soup.|在湯裡加點鹽。|æd|to put two things or numbers together (e.g., 2+2)
rule|名詞|規則|You broke the rules.|你違反了規則。|rul|a statement that says how things should be
pass|動詞|通過；遞給|I hope I pass the exam.|我希望能通過考試。|pæs|to do well enough on a test
produce|動詞|生產、製造|This farm produces milk.|這座農場生產牛奶。|prəˋdus|to make or grow something
sell|動詞|賣|Do you sell stamps?|你們有賣郵票嗎？|sɛl|to exchange something for money
short|形容詞|短的；矮的|I took a short nap.|我小睡了一下。|ʃɔrt|small in length, height, or time
agree|動詞|同意|I agree with you.|我同意你的看法。|əˋgri|to have the same opinion as someone else
law|名詞|法律|It is against the law.|這是違法的。|lɔ|a system or rules made by the government
everything|代名詞|每件事、一切|Everything is ready.|一切都準備好了。|ˋɛvrɪˏθɪŋ|all of the things mentioned
research|名詞|研究|She is doing research on sleep.|她正在做睡眠研究。|ˋrisɝtʃ|careful study to find new facts
cover|動詞|覆蓋；（名詞）封面|Cover the pot and wait.|蓋上鍋子，然後等待。|ˋkʌvɚ|to put something over another thing
paper|名詞|紙；報告|I need a piece of paper.|我需要一張紙。|ˋpepɚ|thin sheets used for writing
position|名詞|位置；職位；立場|She has a good position in the company.|她在公司有很好的職位。|pəˋzɪʃən|a job or place
near|介系詞|靠近|I live near the station.|我住在車站附近。|nɪr|with a small distance between things
human|形容詞|人類的；（名詞）人類|The human body needs water.|人體需要水分。|ˋhjumən|of or about people
computer|名詞|電腦|My computer is very slow today.|我的電腦今天很慢。|kəmˋpjutɚ|a machine for storing and using information
situation|名詞|情況|This is a difficult situation.|這是個困難的情況。|ˏsɪtʃuˋeʃən|what is happening at a time and place
staff|名詞|全體員工|The staff here are very friendly.|這裡的員工很友善。|stæf|employees of a company
activity|名詞|活動|What is your favorite outdoor activity?|你最喜歡的戶外活動是什麼？|ækˋtɪvətɪ|something that people do
film|名詞|電影|We saw a French film last night.|我們昨晚看了一部法國電影。|fɪlm|a movie
morning|名詞|早上|I drink tea in the morning.|我早上喝茶。|ˋmɔrnɪŋ|early part of the day before 12 noon
war|名詞|戰爭|My grandfather fought in the war.|我爺爺參加過那場戰爭。|wɔr|situation where armies fight each other
account|名詞|帳戶、帳號|I want to open a bank account.|我想開一個銀行帳戶。|əˋkaʊnt|an arrangement with a bank to keep your money for you
shop|名詞|商店；（動詞）購物|There is a coffee shop on the corner.|轉角有一家咖啡店。|ʃɑp|a place which sells things
major|形容詞|主要的、重大的|Traffic is a major problem here.|交通是這裡的大問題。|ˋmedʒɚ|important, serious, or large in scope
someone|代名詞|某人|Someone left a bag here.|有人把包包留在這裡。|ˋsʌmˏwʌn|person who is not known or named
above|介系詞|在…上方|The clock is above the door.|時鐘在門的上方。|əˋbʌv|in a higher place than something else
design|動詞|設計；（名詞）設計|She designs clothes for children.|她設計童裝。|dɪˋzaɪn|to plan in a particular way to fulfill a purpose
event|名詞|活動、事件|The event starts at noon.|活動中午開始。|ɪˋvɛnt|something that happens, often something planned
special|形容詞|特別的|Today is a special day.|今天是特別的日子。|ˋspɛʃəl|not ordinary; better than usual
sometimes|副詞|有時候|I sometimes work on Saturdays.|我有時候星期六要上班。|ˋsʌmˏtaɪmz|only at certain times; occasionally
condition|名詞|狀況；條件|The car is in good condition.|這台車的車況很好。|kənˋdɪʃən|the state something is in
carry|動詞|搬、攜帶|Can you help me carry these boxes?|可以幫我搬這些箱子嗎？|ˋkærɪ|to hold something and move it to another place
choose|動詞|選擇|You can choose any color.|你可以選任何顏色。|tʃuz|to select; decide between several possibilities
father|名詞|父親|My father likes fishing.|我爸爸喜歡釣魚。|ˋfɑðɚ|a male parent
decision|名詞|決定|It was a hard decision.|那是個困難的決定。|dɪˋsɪʒən|a choice you make about something after thinking about it
table|名詞|桌子；表格|Dinner is on the table.|晚餐在桌上了。|ˋtebəl|a piece of furniture with a flat top and legs
certain|形容詞|確定的；某些|I'm not certain about the date.|我不確定日期。|ˋsɝtən|being sure about something; without doubt
forward|副詞|向前|Please move forward.|請往前移動。|ˋfɔrwɚd|toward what is ahead or in front
main|形容詞|主要的|What is the main idea of the story?|這個故事的主旨是什麼？|men|most important; most often used
die|動詞|死亡|Plants die without water.|植物沒有水會死。|daɪ|to stop living
bear|動詞|忍受；（名詞）熊|I can't bear this heat.|我受不了這種熱。|bɛr|to accept something unpleasant
cut|動詞|切、剪；削減|Cut the cake into eight pieces.|把蛋糕切成八塊。|kʌt|to divide something with a knife or scissors
describe|動詞|描述|Can you describe the man?|你可以描述那個男人嗎？|dɪˋskraɪb|to say what someone or something is like
himself|代名詞|他自己|He made dinner by himself.|他自己做了晚餐。|hɪmˋsɛlf|the same (male) person who did the action
available|形容詞|可取得的、有空的|Is this seat available?|這個位子有人坐嗎？|əˋveləbəl|able to be used or reached
especially|副詞|尤其、特別|I love fruit, especially mangoes.|我喜歡水果，尤其是芒果。|əˋspɛʃlɪ|more than others
strong|形容詞|強壯的；濃的|He is strong enough to lift this box.|他夠強壯，搬得動這個箱子。|strɔŋ|having big muscles; physically powerful
rise|動詞|上升|Prices continue to rise.|物價持續上漲。|raɪz|to go up
girl|名詞|女孩|The girl in the red dress is my niece.|穿紅色洋裝的女孩是我姪女。|gɝl|a female child
maybe|副詞|也許、可能|Maybe he forgot.|也許他忘了。|ˋmebɪ|possibly but not certainly; perhaps
community|名詞|社區、社群|She helps in her local community.|她在當地社區幫忙。|kəˋmjunətɪ|a group of people who share a common idea or area
else|副詞|其他、另外|Would you like anything else?|你還要別的嗎？|ɛls|other; in addition
particular|形容詞|特定的、特別的|Are you looking for a particular book?|你在找特定的書嗎？|pɚˋtɪkjəlɚ|this one and not any other
role|名詞|角色|She plays an important role in the team.|她在團隊中扮演重要的角色。|rol|the part someone plays in something
join|動詞|加入|Would you like to join us?|你想加入我們嗎？|dʒɔɪn|to become part of a group
difficult|形容詞|困難的|It's difficult to say no to her.|很難拒絕她。|ˋdɪfɪkəlt|hard to do; not easy
please|感嘆詞|請；（動詞）使高興|Two coffees, please.|請給我兩杯咖啡。|pliz|you say this when you politely ask people for things
detail|名詞|細節|Tell me every detail.|把每個細節都告訴我。|ˋditel|a small part of something; tiny fact
difference|名詞|差別|What's the difference between these two?|這兩個有什麼差別？|ˋdɪfərəns|the way two things are not the same
action|名詞|行動|We need to take action now.|我們現在必須採取行動。|ˋækʃən|something that a person or thing does
health|名詞|健康|Smoking is bad for your health.|抽菸有害健康。|hɛlθ|the condition of your body and mind
eat|動詞|吃|What do you want to eat?|你想吃什麼？|it|to put food in your mouth
step|名詞|步驟；腳步|The first step is to turn it on.|第一步是把它打開。|stɛp|one action in a process
true|形容詞|真的、真實的|Is it true that you're moving?|你要搬家是真的嗎？|tru|agreeing with the facts; not false; real or actual
phone|名詞|電話、手機|My phone is out of battery.|我的手機沒電了。|fon|a machine used to talk to people far away
themselves|代名詞|他們自己|The children dressed themselves.|孩子們自己穿好了衣服。|ðəmˋsɛlvz|the same people who did the action
draw|動詞|畫；拉|Can you draw a map for me?|你可以幫我畫張地圖嗎？|drɔ|to create an image using pen or pencil and paper
white|形容詞|白色的|She wore a white dress.|她穿了一件白色洋裝。|waɪt|lightest color; the color of fresh snow and milk
date|名詞|日期；約會|What's the date today?|今天幾號？|det|a day in the calendar such as January 3rd
practice|動詞|練習；（名詞）練習|I practice the piano every day.|我每天練鋼琴。|ˋpræktɪs|to do something many times to improve a skill
model|名詞|型號、模型；模特兒|This is the latest model.|這是最新的型號。|ˋmɑdəl|a copy that represents an object or standard
raise|動詞|舉起；提高；養育|Raise your hand if you agree.|同意的話請舉手。|rez|to increase a quantity, size, intensity or price
customer|名詞|顧客|The customer wants a refund.|顧客想要退款。|ˋkʌstəmɚ|someone who buys goods or services from a business
front|名詞|前面|There is a tree in front of the house.|房子前面有一棵樹。|frʌnt|opposite of back; the forward part of an object
explain|動詞|解釋|Can you explain this to me?|你可以解釋這個給我聽嗎？|ɪkˋsplen|to make clear or easy to understand by describing
door|名詞|門|Someone is at the door.|有人在門口。|dɔr|the thing you open to go into a room
outside|副詞|在外面|It's cold outside.|外面很冷。|aʊtˋsaɪd|not in a building
behind|介系詞|在…後面|The parking lot is behind the building.|停車場在大樓後面。|bɪˋhaɪnd|at the back of
economic|形容詞|經濟的|The country has economic problems.|這個國家有經濟問題。|ˏɛkəˋnɑmɪk|about money, trade, and industry
site|名詞|地點；網站|This is the site of the new school.|這裡是新學校的地點。|saɪt|a place where something is or will be
approach|名詞|方法；（動詞）接近|Let's try a different approach.|我們試試不同的方法。|əˋprotʃ|a way of doing something
teacher|名詞|老師|My teacher gave me good advice.|我的老師給了我很好的建議。|ˋtitʃɚ|a person who teaches others, especially in a school
land|名詞|土地；（動詞）降落|They bought some land near the sea.|他們在海邊買了一些土地。|lænd|a piece of ground
charge|動詞|充電；收費；（名詞）費用|I need to charge my phone.|我的手機需要充電。|tʃɑrdʒ|to put power into a battery
finally|副詞|終於、最後|We finally found the hotel.|我們終於找到飯店了。|ˋfaɪnəlɪ|after a long time or some difficulty
sign|動詞|簽名；（名詞）標誌|Please sign here.|請在這裡簽名。|saɪn|to write your name on something
claim|動詞|聲稱；領取|He claims that he saw a ghost.|他聲稱自己看到鬼。|klem|to say something is true without proof
relationship|名詞|關係|I have a good relationship with my boss.|我和主管的關係很好。|rɪˋleʃənˏʃɪp|the way people feel and act toward each other
travel|動詞|旅行|I love to travel by train.|我喜歡搭火車旅行。|ˋtrævəl|to go to a place that is far away
enjoy|動詞|享受、喜歡|Did you enjoy the movie?|你喜歡那部電影嗎？|ɪnˋdʒɔɪ|to take pleasure in something
death|名詞|死亡|His death was a shock to everyone.|他的死讓大家都很震驚。|dɛθ|the end of life
nice|形容詞|好的、親切的|Your parents are so nice.|你的父母人真好。|naɪs|good or enjoyable
amount|名詞|數量、金額|We spent a large amount of money.|我們花了一大筆錢。|əˋmaʊnt|quantity of something
improve|動詞|改善、進步|I want to improve my English.|我想提升我的英文。|ɪmˋpruv|to make, or become, something better
picture|名詞|圖片、照片|Can you take a picture of us?|你可以幫我們拍張照嗎？|ˋpɪktʃɚ|a painting, drawing, or photograph
boy|名詞|男孩|The boy is playing with his dog.|男孩正在和他的狗玩。|bɔɪ|a young male person
regard|動詞|視為、看待|I regard him as a good friend.|我把他當成好朋友。|rɪˋgɑrd|to think of someone in a certain way
organization|名詞|組織、機構|She works for a health organization.|她在一個健康組織工作。|ˏɔrgənəˋzeʃən|a formal group of people with a particular purpose
happy|形容詞|快樂的|You look happy today.|你今天看起來很開心。|ˋhæpɪ|feeling pleasure or joy; glad
couple|名詞|一對、情侶；（a couple of）幾個|The couple next door is moving out.|隔壁那對夫妻要搬走了。|ˋkʌpəl|two of something; two people; a pair
act|動詞|行動、表現；演戲|He acts like a child sometimes.|他有時候表現得像個孩子。|ækt|to behave in a certain way
range|名詞|範圍|What is your price range?|你的價格範圍是多少？|rendʒ|limits within which something extends or varies
quality|名詞|品質|The quality of this bag is good.|這個包包的品質很好。|ˋkwɑlətɪ|how good or bad something is
project|名詞|專案、計畫|We finished the project on time.|我們準時完成了專案。|ˋprɑdʒɛkt|a planned piece of work for specific purpose
round|形容詞|圓的|We bought a round table.|我們買了一張圓桌。|raʊnd|being in the shape of a circle or ball
opportunity|名詞|機會|This is a great opportunity for you.|這對你是個很好的機會。|ˏɑpɚˋtunətɪ|a chance to do something
road|名詞|路|The road is closed today.|這條路今天封閉。|rod|a long piece of hard land for cars to travel on
accord|名詞|根據（according to）；協議|According to the news, it will rain.|根據新聞，會下雨。|əˋkɔrd|(according to) as said by someone
list|名詞|清單|I made a shopping list.|我列了一張購物清單。|lɪst|a series of written names, words or numbers
wish|動詞|希望；（名詞）願望|I wish I had more free time.|真希望我有更多空閒時間。|wɪʃ|to want something to happen or to become true
therefore|副詞|因此|He was sick and therefore stayed home.|他生病了，因此待在家。|ˋðɛrˏfɔr|for that reason
wear|動詞|穿、戴|What should I wear to the party?|我該穿什麼去派對？|wɛr|to have clothes, glasses, shoes, etc., on your body
fund|名詞|資金、基金|We need more funds for this project.|這個專案需要更多資金。|fʌnd|money for a special purpose
rest|動詞|休息；（名詞）其餘|You need to rest.|你需要休息。|rɛst|to stop working and relax
kid|名詞|小孩|The kids are at school.|孩子們在學校。|kɪd|a child
industry|名詞|產業|She works in the fashion industry.|她在時尚產業工作。|ˋɪndəstrɪ|factories or businesses that make certain products
education|名詞|教育|Education is important for everyone.|教育對每個人都很重要。|ˏɛdʒʊˋkeʃən|the process of giving or receiving teaching
measure|動詞|測量；（名詞）措施|Please measure the window first.|請先量一下窗戶。|ˋmɛʒɚ|to calculate size, weight or temperature of
kill|動詞|殺死|The cold weather killed my plants.|寒冷的天氣害死了我的植物。|kɪl|to end the life of a person or other living thing
serve|動詞|供應、服務|They serve breakfast until ten.|他們供應早餐到十點。|sɝv|to give food or help to someone
likely|形容詞|可能的|It is likely to rain tomorrow.|明天很可能會下雨。|ˋlaɪklɪ|expected to happen; probable
certainly|副詞|當然、一定|I will certainly be there.|我一定會到。|ˋsɝtənlɪ|definitely true or is sure to happen
national|形容詞|國家的、全國的|Today is a national holiday.|今天是國定假日。|ˋnæʃənəl|concerning a nation as a whole
itself|代名詞|它自己|The door closed by itself.|門自己關上了。|ɪtˋsɛlf|referring to it
teach|動詞|教|Can you teach me how to swim?|你可以教我游泳嗎？|titʃ|to help someone learn or do something
field|名詞|田野、場地；領域|The children ran across the field.|孩子們跑過田野。|fild|an open area of land, especially without buildings
security|名詞|安全、保全|Airport security was very strict.|機場安檢非常嚴格。|sɪˋkjʊrətɪ|things done to keep people safe
air|名詞|空氣|Let's get some fresh air.|我們去呼吸點新鮮空氣吧。|ɛr|mixture of gases around the earth that we breathe
benefit|名詞|好處、福利|One benefit of this job is the free lunch.|這份工作的好處之一是免費午餐。|ˋbɛnəfɪt|a good result or effect, something advantageous
trade|名詞|貿易；（動詞）交換|Trade between the two countries is growing.|兩國之間的貿易正在成長。|tred|the buying and selling of goods
risk|名詞|風險|I don't want to take that risk.|我不想冒那個險。|rɪsk|a chance that something bad may happen
news|名詞|新聞、消息|I have some good news for you.|我有好消息要告訴你。|nuz|information about recent events
standard|名詞|標準|This hotel has high standards.|這家飯店的標準很高。|ˋstændɚd|an accepted level of quality; an official measurement
vote|動詞|投票；（名詞）選票|Who did you vote for?|你投給誰？|vot|to make a choice for or against, as in an election
percent|名詞|百分之…|Twenty percent of the students were absent.|百分之二十的學生缺席。|pɚˋsɛnt|one part in every hundred
focus|動詞|專注|I can't focus with this noise.|這麼吵，我沒辦法專心。|ˋfokəs|to give all your attention to something
stage|名詞|階段；舞台|The singer walked onto the stage.|歌手走上舞台。|stedʒ|the place where actors or singers perform
space|名詞|空間；太空|There isn't enough space for a sofa.|空間不夠放沙發。|spes|empty area with nothing in it
instead|副詞|作為替代、反而|I don't drink coffee. I drink tea instead.|我不喝咖啡，改喝茶。|ɪnˋstɛd|when one thing is replaced by another
realize|動詞|意識到、發現|I didn't realize it was so late.|我沒發現已經這麼晚了。|ˋriəˏlaɪz|to become aware of or understand mentally
usually|副詞|通常|I usually get up at seven.|我通常七點起床。|ˋjuʒuəlɪ|normally; regularly
data|名詞|資料、數據|We need to check the data again.|我們需要再檢查一次數據。|ˋdetə|facts or information used to calculate or analyze
single|形容詞|單一的；單身的|I'd like a single room.|我要一間單人房。|ˋsɪŋgəl|only one; for one person
address|名詞|地址；（動詞）處理|What is your home address?|你家的地址是什麼？|əˋdrɛs|the details of where a place is
performance|名詞|表演；表現|The performance lasted two hours.|表演持續了兩個小時。|pɚˋfɔrməns|activity done to entertain an audience
chance|名詞|機會；可能性|Please give me one more chance.|請再給我一次機會。|tʃæns|an opportunity; how likely something is
accept|動詞|接受|Do you accept credit cards?|你們接受信用卡嗎？|əkˋsɛpt|to agree to receive or take something offered
society|名詞|社會|We live in a modern society.|我們生活在現代社會。|səˋsaɪətɪ|a community of people living together
technology|名詞|科技|Technology changes very quickly.|科技變化得很快。|tɛkˋnɑlədʒɪ|the use of science in everyday life and work
mention|動詞|提到|Did he mention my name?|他有提到我的名字嗎？|ˋmɛnʃən|to refer to or talk or write about something
choice|名詞|選擇|You made the right choice.|你做了正確的選擇。|tʃɔɪs|a decision between two or more possibilities
save|動詞|儲蓄、節省；拯救|I'm trying to save money.|我正在努力存錢。|sev|to keep money to use later
common|形容詞|常見的；共同的|This is a very common mistake.|這是很常見的錯誤。|ˋkɑmən|typical, normal; not unusual
culture|名詞|文化|I want to learn about your culture.|我想了解你們的文化。|ˋkʌltʃɚ|beliefs and customs of a particular group
total|名詞|總數；（形容詞）總共的|The total comes to fifty dollars.|總共是五十美元。|ˋtotəl|whole number or amount of something
demand|名詞|需求；（動詞）要求|There is a high demand for nurses.|護理師的需求很大。|dɪˋmænd|how much people want something
material|名詞|材料|What material is this shirt made of?|這件襯衫是什麼材質？|məˋtɪrɪəl|what something is made of
limit|名詞|限制；（動詞）限制|What is the speed limit here?|這裡的速限是多少？|ˋlɪmɪt|the highest or lowest amount allowed
listen|動詞|聽|Listen to me carefully.|仔細聽我說。|ˋlɪsən|to use your ears to hear and understand things
due|形容詞|到期的；預定的|The report is due on Friday.|報告星期五要交。|du|when something is required or expected
wrong|形容詞|錯誤的|I got on the wrong bus.|我搭錯公車了。|rɔŋ|not right, incorrect; not true; bad
foot|名詞|腳|My left foot hurts.|我的左腳會痛。|fʊt|the part of the leg you stand on
effort|名詞|努力|Thank you for all your effort.|謝謝你付出的努力。|ˋɛfɚt|the amount of work used trying to do something
attention|名詞|注意|Please pay attention to the signs.|請注意標誌。|əˋtɛnʃən|focus of your thoughts on something
upon|介系詞|在…之上；一…就|Once upon a time, there was a king.|很久很久以前，有一位國王。|əˋpɑn|more formal term for on
check|動詞|檢查；（名詞）帳單|Please check your email.|請查看你的電子郵件。|tʃɛk|to make sure something is right
complete|動詞|完成；（形容詞）完整的|Please complete this form.|請填完這張表格。|kəmˋplit|to finish or reach the end of doing something
lie|動詞|說謊；躺|Don't lie to me.|不要對我說謊。|laɪ|to say something that you know is not true
pick|動詞|挑選；（pick up）接、撿起|I'll pick you up at six.|我六點去接你。|pɪk|to choose; to go and get someone
reduce|動詞|減少|We need to reduce our costs.|我們需要降低成本。|rɪˋdus|to make something smaller or use less of it
personal|形容詞|個人的、私人的|Can I ask you a personal question?|我可以問你一個私人問題嗎？|ˋpɝsənəl|done by or to a particular person; individual
ground|名詞|地面|The ground is wet after the rain.|下雨後地面是濕的。|graʊnd|solid surface of the earth that we stand on
animal|名詞|動物|What is your favorite animal?|你最喜歡什麼動物？|ˋænəməl|a living creature that is not a plant or person
arrive|動詞|到達|What time does the train arrive?|火車幾點到？|əˋraɪv|to reach the place you are travelling to
patient|名詞|病人；（形容詞）有耐心的|The doctor is with a patient.|醫生正在看病人。|ˋpeʃənt|a person getting medical care
current|形容詞|目前的|What is your current address?|你目前的地址是什麼？|ˋkɝənt|happening or being in the present time
century|名詞|世紀|This church was built in the last century.|這座教堂建於上個世紀。|ˋsɛntʃərɪ|a period of 100 years
evidence|名詞|證據|There is no evidence that he did it.|沒有證據顯示是他做的。|ˋɛvədəns|factual proof that helps to establish the truth
exist|動詞|存在|Do you think ghosts exist?|你認為鬼存在嗎？|ɪgˋzɪst|to be present, alive or real
similar|形容詞|相似的|Our ideas are very similar.|我們的想法很相似。|ˋsɪməlɚ|nearly the same
fight|動詞|打架、對抗；（名詞）爭吵|My brothers fight all the time.|我弟弟們老是打架。|faɪt|to use force to hurt someone
leader|名詞|領導者|She is a strong leader.|她是個有能力的領導者。|ˋlidɚ|a person who is in charge of a group or task
fine|形容詞|好的、沒事的；（名詞）罰款|Don't worry, I'm fine.|別擔心，我沒事。|faɪn|good, acceptable or satisfactory
street|名詞|街道|The street is full of people.|街上都是人。|strit|a road in a city with buildings and places to walk
former|形容詞|以前的|I met my former boss yesterday.|我昨天遇到以前的主管。|ˋfɔrmɚ|being something previously, but not now
contact|動詞|聯絡；（名詞）聯絡|Please contact me if you have questions.|有問題請聯絡我。|ˋkɑntækt|to get in touch with someone
particularly|副詞|特別地|I'm not particularly hungry.|我不是特別餓。|pɚˋtɪkjəlɚlɪ|specially; more than others
wife|名詞|妻子|My wife is a dentist.|我太太是牙醫。|waɪf|a married woman
sport|名詞|運動|What sport do you play?|你做什麼運動？|spɔrt|a game or physical exercise with rules
prepare|動詞|準備|I need to prepare for the meeting.|我需要為會議做準備。|prɪˋpɛr|to make something ready for use
discuss|動詞|討論|Let's discuss this tomorrow.|我們明天討論這件事吧。|dɪˋskʌs|to talk about something seriously or in great detail
response|名詞|回應|I'm still waiting for a response.|我還在等回覆。|rɪˋspɑns|something said or written as an answer to something
voice|名詞|嗓音|She has a beautiful voice.|她的聲音很好聽。|vɔɪs|a sound made when you speak or sing
piece|名詞|一塊、一片|Would you like a piece of cake?|你想來一塊蛋糕嗎？|pis|a small part of something larger
finish|動詞|完成、結束|What time do you finish work?|你幾點下班？|ˋfɪnɪʃ|to complete something
suppose|動詞|猜想；（be supposed to）應該|I suppose you are right.|我想你是對的。|səˋpoz|to think something is probably true
apply|動詞|申請；適用|I want to apply for this job.|我想應徵這份工作。|əˋplaɪ|to ask formally for a job or place
president|名詞|總統；總裁|The president gave a speech.|總統發表了演說。|ˋprɛzədənt|a person in charge of a country, company, or organization
fire|名詞|火、火災；（動詞）解雇|The fire started in the kitchen.|火是從廚房燒起來的。|faɪr|heat and flames from something burning
compare|動詞|比較|Compare the prices before you buy.|買之前先比較價格。|kəmˋpɛr|to consider how similar and different things are
court|名詞|法院；球場|He has to go to court next week.|他下週必須出庭。|kɔrt|a place where a judge decides legal cases
police|名詞|警察|Someone called the police.|有人報了警。|pəˋlis|people whose job is to make others obey the law
store|名詞|商店；（動詞）儲存|The store closes at nine.|這家店九點關門。|stɔr|a place where you can go to buy things
poor|形容詞|貧窮的；差的|He grew up in a poor family.|他在貧窮的家庭長大。|pʊr|without money; not rich
knowledge|名詞|知識|She has a good knowledge of history.|她的歷史知識很豐富。|ˋnɑlɪdʒ|information, understanding, or skill
laugh|動詞|笑|His jokes always make me laugh.|他的笑話總是讓我笑。|læf|to make a happy sound when something is funny
arm|名詞|手臂|He broke his arm last month.|他上個月摔斷了手臂。|ɑrm|a part of your body from your shoulder to your hand
heart|名詞|心、心臟|Running is good for your heart.|跑步對心臟很好。|hɑrt|a part of the body that pumps blood
source|名詞|來源|Milk is a good source of calcium.|牛奶是很好的鈣質來源。|sɔrs|where something comes from
employee|名詞|員工|The company has fifty employees.|這家公司有五十名員工。|ˏɛmplɔɪˋi|a person who works for someone else for payment
manage|動詞|管理；設法做到|She manages a small hotel.|她管理一間小飯店。|ˋmænɪdʒ|to run or operate a business by directing others
simply|副詞|只是、簡單地|Simply add hot water.|只要加熱水就好。|ˋsɪmplɪ|just; in an easy way
bank|名詞|銀行；河岸|Is there a bank around here?|這附近有銀行嗎？|bæŋk|a financial institution that keeps or lends money
firm|名詞|公司；（形容詞）堅固的|He works for a law firm.|他在一家律師事務所工作。|fɝm|a business
cell|名詞|細胞|Your skin makes new cells every day.|你的皮膚每天都會產生新細胞。|sɛl|the smallest living part of a body
article|名詞|文章|I read an interesting article today.|我今天讀到一篇有趣的文章。|ˋɑrtɪkəl|a piece of writing about a particular subject
fast|形容詞|快的|He is a fast runner.|他跑得很快。|fæst|moving or able to move quickly
attack|動詞|攻擊；（名詞）攻擊|The dog tried to attack me.|那隻狗想攻擊我。|əˋtæk|to try to destroy, beat, or injure
foreign|形容詞|外國的|Can you speak any foreign languages?|你會說任何外語嗎？|ˋfɔrɪn|being of a different place or country
surprise|名詞|驚喜、意外|I have a surprise for you.|我有個驚喜要給你。|sɚˋpraɪz|something you did not expect
feature|名詞|特色、功能|This phone has many useful features.|這支手機有很多實用的功能。|ˋfitʃɚ|an important part of something
factor|名詞|因素|Price is an important factor.|價格是重要的因素。|ˋfæktɚ|something that influences a result
pretty|副詞|相當；（形容詞）漂亮的|The food was pretty good.|食物滿好吃的。|ˋprɪtɪ|fairly; quite
recently|副詞|最近|Have you seen him recently?|你最近有見到他嗎？|ˋrisəntlɪ|just a while ago; not long ago
affect|動詞|影響|Lack of sleep can affect your mood.|睡眠不足會影響心情。|əˋfɛkt|to do something that changes something else
drop|動詞|掉落；（名詞）一滴|Don't drop the plates.|別把盤子摔了。|drɑp|to let something fall from your hand
recent|形容詞|最近的|This is a recent photo of my son.|這是我兒子最近的照片。|ˋrisənt|happening or beginning not long ago
relate|動詞|有關聯|This question relates to your job.|這個問題和你的工作有關。|rɪˋlet|to be connected with something
official|形容詞|官方的、正式的|Please check the official website.|請查看官方網站。|əˋfɪʃəl|of or done by someone in authority; formal
financial|形容詞|財務的|He gave me some financial advice.|他給了我一些理財建議。|faɪˋnænʃəl|involving money
miss|動詞|想念；錯過|I miss my family.|我想念我的家人。|mɪs|to feel sad because someone is not with you
art|名詞|藝術|I study art at college.|我在大學讀藝術。|ɑrt|a creative skill using the imagination (e.g., painting)
campaign|名詞|活動、宣傳|They started a campaign to save water.|他們發起了節約用水的活動。|kæmˋpen|a planned set of actions to reach a goal
private|形容詞|私人的|This is a private conversation.|這是私人對話。|ˋpraɪvɪt|personal; not to be seen by everyone
pause|動詞|暫停；（名詞）停頓|Can you pause the movie?|可以暫停電影嗎？|pɔz|to stop doing for a while before continuing
everyone|代名詞|每個人|Everyone is waiting for you.|大家都在等你。|ˋɛvrɪˏwʌn|every person; everybody
forget|動詞|忘記|Don't forget your keys.|別忘了你的鑰匙。|fɚˋgɛt|to not remember something
page|名詞|頁|Please turn to page ten.|請翻到第十頁。|pedʒ|one side of a sheet of paper
worry|動詞|擔心|Don't worry about it.|別擔心那件事。|ˋwɝɪ|to feel concerned or troubled about something
summer|名詞|夏天|It's very hot here in summer.|這裡夏天非常熱。|ˋsʌmɚ|a part of the year when the weather is hot
drink|動詞|喝；（名詞）飲料|Drink more water.|多喝水。|drɪŋk|to take liquid into your mouth
opinion|名詞|意見|What is your opinion?|你的意見是什麼？|əˋpɪnjən|a person's thoughts on a topic
park|名詞|公園；（動詞）停車|The children are playing in the park.|孩子們在公園裡玩。|pɑrk|an open area with grass and trees
represent|動詞|代表|He will represent our school.|他將代表我們學校。|ˏrɛprɪˋzɛnt|to act or speak for others
key|名詞|鑰匙；關鍵|I left my key at home.|我把鑰匙忘在家裡了。|ki|something you use to open a lock or start a car
inside|介系詞|在…裡面|It's warmer inside the house.|屋子裡比較暖和。|ɪnˋsaɪd|being in something
manager|名詞|經理|Can I speak to the manager?|我可以和經理談談嗎？|ˋmænɪdʒɚ|a person who controls and runs a business or group
international|形容詞|國際的|This is an international airport.|這是國際機場。|ˏɪntɚˋnæʃənəl|done or relating to several countries, not just your own
contain|動詞|包含、含有|Does this contain nuts?|這個含有堅果嗎？|kənˋten|to hold something inside something else
notice|動詞|注意到；（名詞）通知|Did you notice her new haircut?|你有注意到她的新髮型嗎？|ˋnotɪs|to become aware by sight, touch, or hearing
wonder|動詞|想知道|I wonder where he is.|我想知道他在哪裡。|ˋwʌndɚ|to want to know something
nature|名詞|大自然；本質|I enjoy being in nature.|我喜歡待在大自然裡。|ˋnetʃɚ|plants, animals, and things not made by people
structure|名詞|結構|The structure of the building is strong.|這棟建築的結構很穩固。|ˋstrʌktʃɚ|a way something is built, arranged, or organized
section|名詞|部分、區域|The fruit section is over there.|水果區在那邊。|ˋsɛkʃən|one of the parts that form something
myself|代名詞|我自己|I made this cake myself.|這個蛋糕是我自己做的。|maɪˋsɛlf|same person as did the action mentioned
exactly|副詞|正好、確切地|That's exactly what I need.|那正是我需要的。|ɪgˋzæktlɪ|no more and no less than; precisely
plant|名詞|植物；（動詞）種植|Can you water my plants?|你可以幫我的植物澆水嗎？|plænt|living thing with leaves and roots growing in soil
paint|動詞|粉刷、畫；（名詞）油漆|We're going to paint the kitchen.|我們要粉刷廚房。|pent|to put color on a surface
worker|名詞|工人、工作者|The workers are fixing the road.|工人正在修路。|ˋwɝkɚ|a person who works
press|動詞|按、壓；（名詞）新聞界|Press this button to start.|按這個按鈕開始。|prɛs|to push something against something else
whatever|代名詞|無論什麼|You can eat whatever you like.|你想吃什麼都可以。|wɑtˋɛvɚ|anything; no matter what
necessary|形容詞|必要的|Is it necessary to book a table?|需要訂位嗎？|ˋnɛsəˏsɛrɪ|needed or required; unavoidable
region|名詞|地區|This region is famous for its tea.|這個地區以茶聞名。|ˋridʒən|a part of a country, of the world, area, etc
growth|名詞|成長|The company had strong growth last year.|公司去年成長很多。|groθ|the act of growing
evening|名詞|傍晚、晚上|What are you doing this evening?|你今天晚上要做什麼？|ˋivnɪŋ|last part of the day and early part of the night
influence|名詞|影響；（動詞）影響|My teacher had a big influence on me.|我的老師對我影響很大。|ˋɪnfluəns|the power to change someone or something
respect|動詞|尊重；（名詞）尊重|I respect your decision.|我尊重你的決定。|rɪˋspɛkt|to think well of someone or what they do
various|形容詞|各種的|We talked about various topics.|我們聊了各種話題。|ˋvɛrɪəs|several; consisting of different things or types
catch|動詞|抓住；趕上|I have to catch the last train.|我必須趕上末班車。|kætʃ|to stop and hold; to be in time for
thus|副詞|因此|He was late and thus missed the train.|他遲到了，因此沒趕上火車。|ðʌs|therefore; so; as a result
skill|名詞|技能|Cooking is a useful skill.|做菜是實用的技能。|skɪl|the ability to do something well
attempt|名詞|嘗試；（動詞）嘗試|He passed on his second attempt.|他第二次嘗試就通過了。|əˋtɛmpt|an act of trying
son|名詞|兒子|Their son is five years old.|他們的兒子五歲。|sʌn|a male child
simple|形容詞|簡單的|The answer is quite simple.|答案相當簡單。|ˋsɪmpəl|not hard to understand or do; not complex
medium|形容詞|中等的|I'd like a medium size, please.|請給我中號。|ˋmidɪəm|middle size, something between other things
average|形容詞|平均的、普通的|The average age here is forty.|這裡的平均年齡是四十歲。|ˋævərɪdʒ|usual; in the middle of a set of numbers
stock|名詞|庫存；股票|Sorry, that size is out of stock.|抱歉，那個尺寸缺貨。|stɑk|the goods a store has to sell
management|名詞|管理|She is studying hotel management.|她正在讀飯店管理。|ˋmænɪdʒmənt|the work of running a business
character|名詞|角色；性格|Who is your favorite character in the book?|書中你最喜歡哪個角色？|ˋkærɪktɚ|a person in a story
bed|名詞|床|I went to bed at eleven.|我十一點上床睡覺。|bɛd|a piece of furniture that people sleep on
hit|動詞|打、撞|The car hit a tree.|車子撞上一棵樹。|hɪt|to strike something hard
establish|動詞|建立|They established the school in 1950.|他們在 1950 年創立了這所學校。|ɪˋstæblɪʃ|to set or create something to last for a long time
indeed|副詞|確實|This is indeed a big problem.|這確實是個大問題。|ɪnˋdid|actually; in fact; in reality
final|形容詞|最後的|This is your final chance.|這是你最後的機會。|ˋfaɪnəl|being the last thing in a series
economy|名詞|經濟|The economy is getting better.|經濟正在好轉。|ɪˋkɑnəmɪ|total of all the goods, services, and wages in an area
fit|動詞|合身；（形容詞）健康的|These shoes don't fit me.|這雙鞋我穿不合腳。|fɪt|to be the right size
guy|名詞|（口語）傢伙、男生|He's a really nice guy.|他是個很好的人。|gaɪ|a man
function|名詞|功能|What is the function of this button?|這個按鈕的功能是什麼？|ˋfʌŋkʃən|what something is intended to be used for; purpose
yesterday|副詞|昨天|I called you yesterday.|我昨天打了電話給你。|ˋjɛstɚde|day before today
image|名詞|圖像；形象|The image on the screen is not clear.|螢幕上的影像不清楚。|ˋɪmɪdʒ|a picture, sculpture, or painting of something
size|名詞|尺寸、大小|What size do you wear?|你穿什麼尺寸？|saɪz|how big or small a thing is
behavior|名詞|行為|His behavior was very strange.|他的行為很奇怪。|bɪˋhevjɚ|a way a person or thing acts; manner
addition|名詞|增加；（in addition）此外|In addition, breakfast is free.|此外，早餐是免費的。|əˋdɪʃən|the act of adding something; a thing added
determine|動詞|決定、查明|Your grades will determine your future.|你的成績會決定你的未來。|dɪˋtɝmɪn|to decide or control what happens
station|名詞|車站|I'll meet you at the station.|我在車站跟你碰面。|ˋsteʃən|a place where you can catch a train or a bus
population|名詞|人口|The population of the city is growing.|這個城市的人口正在成長。|ˏpɑpjəˋleʃən|number of people who live in a country, area, etc
fail|動詞|失敗、不及格|I'm afraid I will fail the test.|我怕考試會不及格。|fel|to not succeed
environment|名詞|環境|We must protect the environment.|我們必須保護環境。|ɪnˋvaɪrənmənt|the natural world in which plants and animals live
production|名詞|生產|The factory stopped production last week.|工廠上週停止生產。|prəˋdʌkʃən|the process of making something on a large scale
contract|名詞|合約|Read the contract before you sign it.|簽約前先看合約。|ˋkɑntrækt|a written agreement that people must follow by law
player|名詞|選手、玩家|He is the best player on the team.|他是隊上最好的選手。|ˋpleɚ|a person who plays sports
comment|名詞|評論、意見|Do you have any comments?|你有任何意見嗎？|ˋkɑmɛnt|something you say or write to give an opinion
enter|動詞|進入；輸入|Please enter your password.|請輸入密碼。|ˋɛntɚ|to go in; to type in information
occur|動詞|發生|The accident occurred at midnight.|意外發生在半夜。|əˋkɝ|to happen
alone|副詞|獨自|I like to travel alone.|我喜歡獨自旅行。|əˋlon|without anyone or anything else
significant|形容詞|重大的、顯著的|There was a significant change in the plan.|計畫有重大的改變。|sɪgˋnɪfɪkənt|large enough to be noticed or have an effect; important
drug|名詞|藥物；毒品|This drug can help with the pain.|這種藥可以緩解疼痛。|drʌg|chemical used as a medicine
wall|名詞|牆|She put a picture on the wall.|她在牆上掛了一幅畫。|wɔl|a high, flat side of a room or building
series|名詞|系列、影集|I'm watching a new TV series.|我正在看一部新的影集。|ˋsɪrɪz|number of things that happen one after another
direct|形容詞|直接的|Is there a direct flight to Tokyo?|有直飛東京的班機嗎？|dəˋrɛkt|going straight, without stopping
success|名詞|成功|The party was a great success.|派對非常成功。|səkˋsɛs|the achievement of a desired purpose or goal
tomorrow|副詞|明天|See you tomorrow.|明天見。|təˋmɔro|day after today
director|名詞|導演；主任|The director made three films last year.|這位導演去年拍了三部電影。|dəˋrɛktɚ|the person in charge of a film or group
clearly|副詞|清楚地|Please speak slowly and clearly.|請說慢一點、清楚一點。|ˋklɪrlɪ|in a way that is easy to understand; obviously
lack|名詞|缺乏；（動詞）缺乏|I'm tired from a lack of sleep.|我因為睡眠不足而疲倦。|læk|the state of not having enough of something
review|動詞|複習、檢視；（名詞）評論|I review new words every night.|我每天晚上複習新單字。|riˋvju|to carefully look at the quality of something
depend|動詞|取決於；依靠|It depends on the weather.|那要看天氣。|dɪˋpɛnd|to be decided by something else
race|名詞|比賽、賽跑；種族|She won the race.|她贏了賽跑。|res|a contest to see who is fastest
recognize|動詞|認出|I didn't recognize you with short hair.|你剪短髮，我沒認出你。|ˋrɛkəgˏnaɪz|to know someone you have seen before
window|名詞|窗戶|Can I have a window seat?|可以給我靠窗的座位嗎？|ˋwɪndo|an opening in a wall or door to let in light
purpose|名詞|目的|What is the purpose of your visit?|你來訪的目的是什麼？|ˋpɝpəs|the reason for which something is done; aim; goal
department|名詞|部門|I work in the sales department.|我在業務部工作。|dɪˋpɑrtmənt|a division of a larger part or organization
gain|動詞|獲得、增加|I don't want to gain weight.|我不想變胖。|gen|to get something wanted, needed, or valued
tree|名詞|樹|There is a bird in that tree.|那棵樹上有一隻鳥。|tri|a tall plant with a trunk, branches, and leaves
college|名詞|大學、學院|My sister is in college.|我姊姊在念大學。|ˋkɑlɪdʒ|school or educational institution for adults
argue|動詞|爭吵、爭論|I don't want to argue with you.|我不想和你爭吵。|ˋɑrgju|to disagree, often in an angry way
board|名詞|板子；董事會；（動詞）登機|The teacher wrote it on the board.|老師把它寫在黑板上。|bɔrd|a surface for posting or showing information
holiday|名詞|假日、假期|Where are you going for the holiday?|你假期要去哪裡？|ˋhɑləˏde|a day when people don't go to work or school
mark|名詞|記號、分數；（動詞）標記|There is a mark on your shirt.|你的襯衫上有個痕跡。|mɑrk|a spot or sign on something
church|名詞|教堂|They go to church every Sunday.|他們每週日上教堂。|tʃɝtʃ|a building where religious people gather and pray
machine|名詞|機器|The coffee machine is broken.|咖啡機壞了。|məˋʃin|a piece of equipment used to do work
achieve|動詞|達成|You can achieve your goals.|你可以達成目標。|əˋtʃiv|to succeed in doing something good, usually by working hard
item|名詞|物品、項目|How many items did you buy?|你買了幾樣東西？|ˋaɪtəm|a distinct, individual thing, often part of a group
prove|動詞|證明|Can you prove it?|你能證明嗎？|pruv|to demonstrate truth by providing evidence
cent|名詞|分（貨幣單位）|This candy costs fifty cents.|這顆糖果五十分錢。|sɛnt|one hundredth of a dollar
season|名詞|季節|Spring is my favorite season.|春天是我最喜歡的季節。|ˋsizən|one of the four parts of the year
floor|名詞|地板；樓層|My office is on the third floor.|我的辦公室在三樓。|flɔr|a part of a room on which you stand
stuff|名詞|東西|I have a lot of stuff in my bag.|我的包包裡有很多東西。|stʌf|generic description for things, materials, objects
wide|形容詞|寬的|The river is very wide here.|這裡的河很寬。|waɪd|having a great distance from one side to the other
anyone|代名詞|任何人|Does anyone have a pen?|有人有筆嗎？|ˋɛnɪˏwʌn|any person
method|名詞|方法|This is a good method for learning words.|這是學單字的好方法。|ˋmɛθəd|an organized and planned way of doing something
analysis|名詞|分析|The analysis took two weeks.|分析花了兩週。|əˋnæləsɪs|a careful study to better understand something
election|名詞|選舉|The election is next month.|選舉在下個月。|ɪˋlɛkʃən|the process of choosing someone by voting
military|形容詞|軍事的|The country has strong military power.|這個國家的軍事力量很強。|ˋmɪləˏtɛrɪ|about soldiers or the army
hotel|名詞|飯店|Which hotel are you staying at?|你住哪家飯店？|hoˋtɛl|a place where people can stay when traveling
club|名詞|社團、俱樂部|I joined a book club.|我加入了讀書會。|klʌb|a group of people who share an interest, as in sport
below|介系詞|在…下面|The temperature is below zero.|氣溫在零度以下。|bɪˋlo|in a lower position, place, or level
movie|名詞|電影|Let's watch a movie tonight.|今晚來看電影吧。|ˋmuvɪ|a story shown in moving pictures; a film
doctor|名詞|醫生|You should ask your doctor.|你應該問醫生。|ˋdɑktɚ|a person who treats sick people
discussion|名詞|討論|We had a long discussion about money.|我們針對錢的問題討論了很久。|dɪˋskʌʃən|a talk in which people share their ideas
sorry|形容詞|抱歉的；難過的|I'm sorry, I'm late.|對不起，我遲到了。|ˋsɑrɪ|feeling bad about something you did
challenge|名詞|挑戰|This job is a real challenge.|這份工作真的很有挑戰。|ˋtʃæləndʒ|something new and hard to do
nation|名詞|國家|The whole nation watched the game.|全國都在看這場比賽。|ˋneʃən|an area or region controlled by a government and army
nearly|副詞|將近、幾乎|I nearly missed the train.|我差點沒趕上火車。|ˋnɪrlɪ|not completely; almost
statement|名詞|聲明；陳述|The company made a statement today.|公司今天發表了聲明。|ˋstetmənt|the act or process of saying something formally
link|名詞|連結；關聯|Please click the link in the email.|請點電子郵件裡的連結。|lɪŋk|a connection; words you click on a web page
despite|介系詞|儘管|We went out despite the rain.|儘管下雨，我們還是出門了。|dɪˋspaɪt|without being affected by something; in spite of
introduce|動詞|介紹|Let me introduce my friend.|讓我介紹我的朋友。|ˏɪntrəˋdus|to make someone known to another by name
advantage|名詞|優勢、好處|Speaking two languages is an advantage.|會說兩種語言是一種優勢。|ədˋvæntɪdʒ|a thing making the chance of success higher
ready|形容詞|準備好的|Are you ready to go?|你準備好出發了嗎？|ˋrɛdɪ|prepared to do something
marry|動詞|結婚|Will you marry me?|你願意和我結婚嗎？|ˋmærɪ|to become the husband or wife of someone
strike|名詞|罷工；（動詞）打擊|The bus drivers are on strike.|公車司機正在罷工。|straɪk|a time when workers refuse to work
mile|名詞|英里|I run two miles every morning.|我每天早上跑兩英里。|maɪl|a unit of distance; 1.6 kilometers
seek|動詞|尋求|You should seek help from a doctor.|你應該尋求醫生的協助。|sik|to search for; to try to find; look for
ability|名詞|能力|She has the ability to learn quickly.|她有快速學習的能力。|əˋbɪlətɪ|the power or skill to do something
unit|名詞|單位；單元|We will study unit five today.|我們今天要讀第五單元。|ˋjunɪt|one part of a larger thing
card|名詞|卡片|Can I pay with a credit card?|我可以用信用卡付款嗎？|kɑrd|a small piece of stiff paper or plastic
hospital|名詞|醫院|My grandmother is in the hospital.|我奶奶住院了。|ˋhɑspɪtəl|a building for sick people, with doctors and nurses
quickly|副詞|快速地|He finished his lunch quickly.|他很快就吃完午餐。|ˋkwɪklɪ|without taking a lot of time; fast
interview|名詞|面試、訪談|I have a job interview tomorrow.|我明天有工作面試。|ˋɪntɚˏvju|a meeting where someone asks you questions
agreement|名詞|協議、同意|The two sides reached an agreement.|雙方達成了協議。|əˋgrimənt|a decision that two or more people share
release|動詞|發行、釋放|The band will release a new song.|這個樂團將發行新歌。|rɪˋlis|to make something available; to set free
tax|名詞|稅|Does this price include tax?|這個價格含稅嗎？|tæks|money taken by a government from its people
solution|名詞|解決方法|We found a solution to the problem.|我們找到了解決問題的方法。|səˋluʃən|something that ends a problem
capital|名詞|首都；資本|Tokyo is the capital of Japan.|東京是日本的首都。|ˋkæpətəl|the main city of a country
popular|形容詞|受歡迎的|This song is very popular.|這首歌很受歡迎。|ˋpɑpjəlɚ|liked or enjoyed by many people
specific|形容詞|具體的、特定的|Can you be more specific?|你可以說得更具體一點嗎？|spɪˋsɪfɪk|special or particular; clearly presented or stated
beautiful|形容詞|美麗的|What a beautiful day!|多麼美好的一天！|ˋbjutəfəl|having very attractive or appealing physical qualities
fear|名詞|恐懼；（動詞）害怕|I have a fear of flying.|我害怕搭飛機。|fɪr|unpleasant feelings caused by being aware of danger
aim|名詞|目標；（動詞）以…為目標|Our aim is to help people.|我們的目標是幫助人們。|em|a goal
television|名詞|電視|I don't watch much television.|我不太看電視。|ˋtɛləˏvɪʒən|a device that broadcasts programs, movies, or show
serious|形容詞|嚴重的；認真的|Are you serious?|你是認真的嗎？|ˋsɪrɪəs|important or bad; not joking
target|名詞|目標|We reached our sales target.|我們達成了銷售目標。|ˋtɑrgɪt|a goal or amount you are trying to achieve
degree|名詞|度；學位|It's thirty degrees today.|今天三十度。|dɪˋgri|a unit for measuring temperature or angles
pull|動詞|拉|Pull the door, don't push.|門要用拉的，不要推。|pʊl|to hold something and move it toward you
red|形容詞|紅色的|I like the red one better.|我比較喜歡紅色的那個。|rɛd|being the color of blood
husband|名詞|丈夫|Her husband is a lawyer.|她的丈夫是律師。|ˋhʌzbənd|a married man
access|名詞|使用權、通道|Do you have access to the internet?|你能上網嗎？|ˋæksɛs|the right or way to use or enter
movement|名詞|動作；運動（社會）|The dancer's movements were beautiful.|舞者的動作很優美。|ˋmuvmənt|an act of moving
treat|動詞|對待；治療；請客|They treat me like family.|他們把我當家人對待。|trit|to act in a certain way toward someone
identify|動詞|辨認、找出|Can you identify the problem?|你能找出問題嗎？|aɪˋdɛntəˏfaɪ|to find out who or what something is
loss|名詞|損失、失去|The company reported a big loss.|公司公布了巨額虧損。|lɔs|the fact of having less than before
shall|助動詞|（提議）要不要；將|Shall we go?|我們走吧？|ʃæl|used to make an offer or suggestion
modern|形容詞|現代的|I prefer modern furniture.|我比較喜歡現代風格的家具。|ˋmɑdɚn|of the present time; up to date; contemporary
pressure|名詞|壓力|I'm under a lot of pressure at work.|我工作壓力很大。|ˋprɛʃɚ|worry caused by having too much to do
bus|名詞|公車|I take the bus to work.|我搭公車上班。|bʌs|a large road vehicle that carries many people
treatment|名詞|治療；對待|The treatment takes six weeks.|治療需要六週。|ˋtritmənt|medical care for an illness or injury
conference|名詞|會議、研討會|She is at a conference in Seoul.|她在首爾參加研討會。|ˋkɑnfərəns|a large meeting where people share ideas
yourself|代名詞|你自己|Please take care of yourself.|請好好照顧自己。|jʊrˋsɛlf|the person being spoken to
supply|名詞|供應；（動詞）供應|The water supply was cut off.|供水被切斷了。|səˋplaɪ|an amount of something ready to be used
village|名詞|村莊|My grandparents live in a small village.|我的祖父母住在小村莊。|ˋvɪlɪdʒ|a small town in the country
worth|形容詞|值得的、有…價值|This book is worth reading.|這本書值得一讀。|wɝθ|good or useful enough for
natural|形容詞|自然的、天然的|It is natural to feel nervous.|覺得緊張是很自然的。|ˋnætʃərəl|normal; not made by humans
express|動詞|表達|He finds it hard to express his feelings.|他覺得很難表達自己的感受。|ɪkˋsprɛs|to state or show what you think or how you feel
indicate|動詞|顯示、表示|Studies indicate that sleep helps memory.|研究顯示睡眠有助記憶。|ˋɪndəˏket|to show something or point to it
attend|動詞|出席、上（學）|I can't attend the meeting today.|我今天不能出席會議。|əˋtɛnd|to be present at an event
brother|名詞|兄弟|My brother is two years older than me.|我哥哥比我大兩歲。|ˋbrʌðɚ|a boy or man who shares a parent with you
investment|名詞|投資|Buying a house is a big investment.|買房子是一大筆投資。|ɪnˋvɛstmənt|something bought in the hope that its value will rise
score|名詞|分數、比分；（動詞）得分|What was the final score?|最後比分是多少？|skɔr|the number of points in a game or test
organize|動詞|組織、整理|I need to organize my desk.|我需要整理我的書桌。|ˋɔrgəˏnaɪz|to arrange and plan things (e.g., a party)
trip|名詞|旅行|How was your trip?|你的旅行如何？|trɪp|journey or visit to a place
beyond|介系詞|超過、在…之外|The price is beyond my budget.|這個價格超出我的預算。|bɪˋjɑnd|more than; on the farther side of
sleep|動詞|睡覺；（名詞）睡眠|I sleep seven hours a night.|我每晚睡七小時。|slip|to rest your body in bed, as at night time
fish|名詞|魚；（動詞）釣魚|We had fish for dinner.|我們晚餐吃魚。|fɪʃ|an animal that lives and swims in water
promise|動詞|承諾；（名詞）承諾|I promise I won't be late.|我保證不會遲到。|ˋprɑmɪs|to say you will certainly do something
potential|名詞|潛力；（形容詞）潛在的|She has the potential to be a great singer.|她有成為優秀歌手的潛力。|pəˋtɛnʃəl|the ability to become something in the future
energy|名詞|能量、活力|I don't have any energy today.|我今天一點活力都沒有。|ˋɛnɚdʒɪ|physical or mental strength
trouble|名詞|麻煩、困難|I had trouble finding your house.|我找你家找得很辛苦。|ˋtrʌbəl|the state of difficulty or stress
relation|名詞|關係|Relations between the two countries are good.|兩國的關係良好。|rɪˋleʃən|the way people or countries behave toward each other
touch|動詞|觸摸|Please do not touch the paintings.|請勿觸摸畫作。|tʌtʃ|to feel an object with your fingers, etc
file|名詞|檔案|I can't open this file.|我打不開這個檔案。|faɪl|information kept together on a computer
middle|名詞|中間|He stood in the middle of the room.|他站在房間中央。|ˋmɪdəl|a place that is halfway between two things
bar|名詞|酒吧；條、棒|Let's meet at the hotel bar.|我們在飯店的酒吧見。|bɑr|a place where people buy and drink alcohol
suffer|動詞|受苦、患有|Many people suffer from back pain.|很多人有背痛的困擾。|ˋsʌfɚ|to experience pain, illness, or injury
strategy|名詞|策略|We need a new sales strategy.|我們需要新的銷售策略。|ˋstrætədʒɪ|a careful plan or method for achieving a goal
deep|形容詞|深的|The lake is very deep.|這座湖很深。|dip|going far down from the surface
except|介系詞|除了…之外|Everyone came except Tom.|除了湯姆，大家都來了。|ɪkˋsɛpt|not including; other than
clean|形容詞|乾淨的；（動詞）打掃|My room is clean now.|我的房間現在很乾淨。|klin|free from dirt or marks
tend|動詞|傾向、往往會|I tend to eat more when I'm stressed.|我壓力大時往往會吃比較多。|tɛnd|to regularly behave in a certain way
advance|名詞|進展；（in advance）事先|Please book in advance.|請事先預訂。|ədˋvæns|movement forward; (in advance) before a certain time
fill|動詞|裝滿、填寫|Fill the bottle with water.|把瓶子裝滿水。|fɪl|to make something full
star|名詞|星星；明星|You can see many stars here at night.|這裡晚上可以看到很多星星。|stɑr|a bright planet of gas in the night sky
network|名詞|網路；人脈|The network is down again.|網路又斷了。|ˋnɛtˏwɝk|a system of connections
generally|副詞|一般來說|Buses are generally on time here.|這裡的公車一般都很準時。|ˋdʒɛnərəlɪ|usually; as a rule; by, to, or for most people
operation|名詞|手術；運作|My father had an operation last week.|我爸爸上週動了手術。|ˏɑpəˋreʃən|medical work in which a doctor cuts into the body
match|名詞|比賽；（動詞）相配|Did you watch the tennis match?|你有看那場網球比賽嗎？|mætʃ|a sports competition between two people or teams
avoid|動詞|避免|Try to avoid spicy food.|盡量避免吃辣。|əˋvɔɪd|to prevent from happening, or stay away from
seat|名詞|座位|Is this seat taken?|這個位子有人坐嗎？|sit|something on which a person can sit
throw|動詞|丟|Throw the ball to me.|把球丟給我。|θro|to make something fly through the air with your hand
task|名詞|任務、工作|This task will take an hour.|這項工作要花一小時。|tæsk|a big or small piece of work someone has to do
normal|形容詞|正常的|It is normal to make mistakes.|犯錯是正常的。|ˋnɔrməl|standard or regular way of doing something
goal|名詞|目標；（球賽）得分|My goal is to read one book a week.|我的目標是每週讀一本書。|gol|something you try to do or achieve; an aim
associate|動詞|聯想、把…連在一起|I associate summer with the beach.|說到夏天，我就想到海灘。|əˋsoʃɪˏet|to connect things in your mind
blue|形容詞|藍色的|The sky is so blue today.|今天的天空好藍。|blu|color of the clear sky
positive|形容詞|正面的、積極的|She is always positive about life.|她對生活總是很積極。|ˋpɑzətɪv|hopeful and confident; good
option|名詞|選項|We have two options.|我們有兩個選項。|ˋɑpʃən|a possibility out of several that can be chosen; choice
box|名詞|箱子、盒子|What's in the box?|盒子裡是什麼？|bɑks|a container with straight sides, often with a lid
huge|形容詞|巨大的|They live in a huge house.|他們住在一間超大的房子。|hjudʒ|very very large
message|名詞|訊息|Can I leave a message?|我可以留言嗎？|ˋmɛsɪdʒ|information sent or left for someone
instance|名詞|例子；（for instance）例如|Try something new, for instance, dancing.|試試新的事物，例如跳舞。|ˋɪnstəns|an example of something; case
style|名詞|風格、款式|I like your style.|我喜歡你的風格。|staɪl|the particular way something is done or made
refer|動詞|提到；參考|Please refer to page five.|請參考第五頁。|rɪˋfɝ|to look at something for information
cold|形容詞|冷的；（名詞）感冒|It's really cold today.|今天真的很冷。|kold|having a very low temperature
push|動詞|推；按|Push the door hard.|用力推門。|pʊʃ|to force something away from you
quarter|名詞|一刻鐘；四分之一；季度|It's a quarter past nine.|現在九點十五分。|ˋkwɔrtɚ|15 minutes; one of four equal parts
assume|動詞|假設、以為|I assume you know each other.|我想你們彼此認識吧。|əˋsum|to think something is true without proof
baby|名詞|嬰兒|The baby is sleeping.|寶寶在睡覺。|ˋbebɪ|a very young child
successful|形容詞|成功的|He is a successful businessman.|他是個成功的商人。|səkˋsɛsfəl|having the desired effect or result
sing|動詞|唱歌|She likes to sing in the shower.|她喜歡洗澡時唱歌。|sɪŋ|to make musical sounds with your voice
doubt|名詞|懷疑；（動詞）懷疑|I have no doubt about it.|我對此毫不懷疑。|daʊt|the feeling of not being sure
competition|名詞|比賽、競爭|She won a singing competition.|她贏得了歌唱比賽。|ˏkɑmpəˋtɪʃən|an event in which people try to win
theory|名詞|理論|It works in theory.|理論上行得通。|ˋθɪərɪ|an idea that tries to explain something
propose|動詞|提議；求婚|I propose that we take a break.|我提議休息一下。|prəˋpoz|to suggest an idea or plan
reference|名詞|參考；推薦信|Keep this list for future reference.|留著這份清單，以後可以參考。|ˋrɛfərəns|the act of looking at something for information
argument|名詞|爭吵；論點|We had an argument last night.|我們昨晚吵了一架。|ˋɑrgjəmənt|an angry talk between people who disagree
adult|名詞|成人|Two adults and one child, please.|兩張全票，一張兒童票。|əˋdʌlt|a person or animal that is fully grown
fly|動詞|飛、搭飛機|We will fly to Osaka tomorrow.|我們明天要飛去大阪。|flaɪ|to travel through the air using wings
document|名詞|文件|Please print this document.|請把這份文件印出來。|ˋdɑkjəmənt|a paper that gives official information
pattern|名詞|圖案；模式|I like the pattern on your dress.|我喜歡你洋裝上的圖案。|ˋpætɚn|a design of repeated shapes or lines
application|名詞|申請；應用程式|I sent my application last week.|我上週寄出了申請。|ˏæpləˋkeʃən|a formal request for a job, building permission, etc
hot|形容詞|熱的；辣的|Be careful, the tea is hot.|小心，茶很燙。|hɑt|having a high temperature
obviously|副詞|顯然|He is obviously tired.|他顯然累了。|ˋɑbvɪəslɪ|in a way that is easy to see or understand
unclear|形容詞|不清楚的|The instructions are unclear.|說明不清楚。|ʌnˋklɪr|not easy to understand; not obvious
bill|名詞|帳單|Can we have the bill, please?|麻煩幫我們結帳。|bɪl|a piece of paper showing what you have to pay
search|動詞|搜尋；（名詞）搜尋|I searched everywhere for my wallet.|我到處找我的錢包。|sɝtʃ|to carefully look for something
separate|形容詞|分開的；（動詞）分開|We sleep in separate rooms.|我們睡在不同的房間。|ˋsɛpərɪt|not joined or together; different
central|形容詞|中心的、中央的|The hotel is in central London.|飯店在倫敦市中心。|ˋsɛntrəl|being in the middle
career|名詞|職業生涯|She wants a career in medicine.|她想從事醫療工作。|kəˋrɪr|a particular occupation in professional life
anyway|副詞|無論如何、反正|It was raining, but we went anyway.|雖然下雨，我們還是去了。|ˋɛnɪˏwe|in spite of that
speech|名詞|演講|He gave a short speech.|他發表了簡短的演講。|spitʃ|a talk given to a group of people
dog|名詞|狗|My dog loves long walks.|我的狗喜歡散步走很久。|dɔg|an animal that barks, often kept as a pet
officer|名詞|官員、警官|The police officer helped us.|那位警官幫了我們。|ˋɔfəsɚ|a person with an important position in an organization
throughout|介系詞|遍及、從頭到尾|The store is open throughout the year.|這家店全年營業。|θruˋaʊt|during all of a time; in every part of
oil|名詞|油|Heat some oil in the pan.|在鍋裡熱一些油。|ɔɪl|a thick liquid used for cooking or fuel
dress|名詞|洋裝；（動詞）穿衣|She bought a dress for the wedding.|她為了婚禮買了一件洋裝。|drɛs|a piece of women's clothing with a top and a skirt
profit|名詞|利潤|The shop made a small profit.|這家店賺了一點利潤。|ˋprɑfɪt|money made after paying all costs
guess|動詞|猜|Guess what I bought today.|猜猜我今天買了什麼。|gɛs|to give an answer without knowing if it is correct
fun|形容詞|有趣的；（名詞）樂趣|The party was really fun.|派對真的很好玩。|fʌn|amusing and enjoyable
protect|動詞|保護|Wear a hat to protect your skin.|戴帽子保護皮膚。|prəˋtɛkt|to defend someone or something from harm or danger
resource|名詞|資源|Water is an important resource.|水是重要的資源。|ˋrisɔrs|something useful that you can use when needed
science|名詞|科學|My son is good at science.|我兒子的科學很好。|ˋsaɪəns|knowledge of the physical world based on facts
disease|名詞|疾病|Doctors are studying the disease.|醫生正在研究這種疾病。|dɪˋziz|an illness that affects a person, animal, or plant
balance|名詞|平衡；餘額|I want a better work and life balance.|我想要工作和生活更平衡。|ˋbæləns|a state in which things are equal
damage|名詞|損害；（動詞）損壞|The storm caused a lot of damage.|暴風雨造成很大的損害。|ˋdæmɪdʒ|physical harm that is done to something
basis|名詞|基礎；（on a daily basis）每天|I use this app on a daily basis.|我每天都用這個應用程式。|ˋbesɪs|the way something is organized or done
author|名詞|作者|Who is the author of this book?|這本書的作者是誰？|ˋɔθɚ|a person who writes books, plays, poems, etc
basic|形容詞|基本的|I only know a few basic words.|我只會幾個基本的單字。|ˋbesɪk|simple and most important
encourage|動詞|鼓勵|My parents encourage me to try new things.|我爸媽鼓勵我嘗試新事物。|ɪnˋkɝɪdʒ|to give someone hope or confidence
hair|名詞|頭髮|I need to wash my hair.|我需要洗頭。|hɛr|the long, thin strands on your head
male|形容詞|男性的、雄性的|Is your cat male or female?|你的貓是公的還是母的？|mel|of the sex that does not give birth
operate|動詞|操作；營運；動手術|Do you know how to operate this machine?|你知道怎麼操作這台機器嗎？|ˋɑpəˏret|to use and control a machine
reflect|動詞|反映；反射|The price reflects the quality.|價格反映了品質。|rɪˋflɛkt|to show what something is like
exercise|動詞|運動；（名詞）練習|I try to exercise every day.|我盡量每天運動。|ˋɛksɚˏsaɪz|to work out to become stronger and healthier
useful|形容詞|有用的|This app is very useful.|這個應用程式很實用。|ˋjusfəl|that can help with a particular task
restaurant|名詞|餐廳|That restaurant is always full.|那家餐廳總是客滿。|ˋrɛstərənt|a place where you can order, buy and eat a meal
income|名詞|收入|His income is higher this year.|他今年的收入比較高。|ˋɪnˏkʌm|earned money from work, investments, or business
property|名詞|財產、房地產|This is private property.|這裡是私人土地。|ˋprɑpɚtɪ|things, buildings, or pieces of land owned by someone
previous|形容詞|之前的|Do you have any previous experience?|你之前有相關經驗嗎？|ˋprivɪəs|existing or happening before the present time
dark|形容詞|黑暗的；深色的|It gets dark early in winter.|冬天天黑得早。|dɑrk|having little or no light; not light in color
imagine|動詞|想像|Imagine living on an island.|想像住在一座島上。|ɪˋmædʒɪn|to think creatively about; form a mental picture of
okay|形容詞|可以的、沒事的|Is everything okay?|一切都還好嗎？|oˋke|all right; fine
earn|動詞|賺取|How much does she earn?|她賺多少錢？|ɝn|to get money for work
daughter|名詞|女兒|Our daughter starts school this year.|我們女兒今年開始上學。|ˋdɔtɚ|a female child of someone
post|動詞|張貼、發文；（名詞）貼文|I will post the photos tonight.|我今晚會貼照片。|post|to put something online for others to see
newspaper|名詞|報紙|My father reads the newspaper every day.|我爸爸每天看報紙。|ˋnuzˏpepɚ|printed sheets with news stories
define|動詞|定義|How do you define success?|你如何定義成功？|dɪˋfaɪn|to explain the meaning of words
conclusion|名詞|結論|What is your conclusion?|你的結論是什麼？|kənˋkluʒən|a judgment made after thinking
clock|名詞|時鐘|The clock on the wall is slow.|牆上的時鐘慢了。|klɑk|a device that shows the time
everybody|代名詞|每個人|Everybody loves her cooking.|大家都愛吃她煮的菜。|ˋɛvrɪˏbɑdɪ|every person; everyone
weekend|名詞|週末|Have a nice weekend!|週末愉快！|ˋwikˏɛnd|Saturday and Sunday
perform|動詞|表演；執行|The band will perform tonight.|樂團今晚會表演。|pɚˋfɔrm|to act, sing, or dance for other people
professional|形容詞|專業的|You need professional advice.|你需要專業的建議。|prəˋfɛʃənəl|of or from someone trained for a job
mine|代名詞|我的（東西）|This umbrella is mine.|這把傘是我的。|maɪn|that thing that belongs to me
debate|名詞|辯論、爭論|There was a debate about the new law.|大家針對新法律展開辯論。|dɪˋbet|general public discussion of a topic
memory|名詞|記憶、回憶|I have a bad memory for names.|我記不太住名字。|ˋmɛmərɪ|the ability to remember things
green|形容詞|綠色的|I'd like some green tea.|我想要一些綠茶。|grin|color of young leaves
song|名詞|歌|What's the name of this song?|這首歌叫什麼名字？|sɔŋ|some music with words in verse
object|名詞|物體；（動詞）反對|What is that strange object?|那個奇怪的東西是什麼？|ˋɑbdʒɪkt|a thing you can see or touch
maintain|動詞|維持；保養|It is hard to maintain a healthy weight.|維持健康的體重很難。|menˋten|to keep, exist or continue without changing
credit|名詞|功勞；信用|She took the credit for my work.|她搶了我的功勞。|ˋkrɛdɪt|praise for something good that was done
ring|名詞|戒指；（動詞）響|He gave her a gold ring.|他送她一枚金戒指。|rɪŋ|a piece of jewelry worn on a finger
discover|動詞|發現|We discovered a great little coffee shop.|我們發現一家很棒的小咖啡館。|dɪˋskʌvɚ|to find something new that was not known before
dead|形容詞|死的；沒電的|My phone battery is dead.|我的手機沒電了。|dɛd|not alive; no longer working
afternoon|名詞|下午|I have a class this afternoon.|我今天下午有課。|ˏæftɚˋnun|time after 12:00 and before the evening meal
prefer|動詞|比較喜歡|I prefer tea to coffee.|比起咖啡，我更喜歡茶。|prɪˋfɝ|to like something better than something else
extend|動詞|延長|Can I extend my stay?|我可以延長住宿嗎？|ɪkˋstɛnd|to make something longer
possibility|名詞|可能性|There is a possibility of rain.|有可能會下雨。|ˏpɑsəˋbɪlətɪ|something with a chance of happening or being true
direction|名詞|方向|Are we going in the right direction?|我們走的方向對嗎？|dəˋrɛkʃən|the way you are going or facing
facility|名詞|設施|This sports facility is open to everyone.|這個運動設施開放給所有人。|fəˋsɪlətɪ|a building or place with a special use
variety|名詞|多樣、種類|The shop sells a variety of cheeses.|這家店賣各式各樣的起司。|vəˋraɪətɪ|many different types of something
daily|形容詞|每天的|Walking is part of my daily life.|走路是我日常生活的一部分。|ˋdelɪ|happening every day
clothes|名詞|衣服|I need to wash my clothes.|我需要洗衣服。|kloz|things you wear on your body
screen|名詞|螢幕|My phone screen is broken.|我的手機螢幕破了。|skrin|the flat part of a computer, phone, or TV with images
track|動詞|追蹤；（名詞）軌道、足跡|You can track your order online.|你可以在網路上追蹤訂單。|træk|to follow something to see where it is
dance|動詞|跳舞；（名詞）舞蹈|Do you want to dance?|你想跳舞嗎？|dæns|to move your body rhythmically to music
completely|副詞|完全地|I completely forgot about it.|我完全忘了這件事。|kəmˋplitlɪ|in every way or as much as possible
female|形容詞|女性的、雌性的|The team has five female players.|這支隊伍有五位女選手。|ˋfimel|of the sex that gives birth to babies
responsibility|名詞|責任|It's my responsibility to lock the door.|鎖門是我的責任。|rɪˏspɑnsəˋbɪlətɪ|something that it is your job to do
original|形容詞|原本的；原創的|This is the original version.|這是原始版本。|əˋrɪdʒənəl|first; not copied from anything else
sister|名詞|姊妹|My sister lives in Canada.|我姊姊住在加拿大。|ˋsɪstɚ|a girl or woman with the same parents as you
rock|名詞|岩石；搖滾樂|We sat on a big rock by the river.|我們坐在河邊的大石頭上。|rɑk|a big stone; hard, solid substance forming mountains
dream|名詞|夢、夢想|I had a strange dream last night.|我昨晚做了一個奇怪的夢。|drim|the pictures and feelings you have while asleep
nor|連接詞|也不|He can neither read nor write.|他既不會讀也不會寫。|nɔr|and not either
university|名詞|大學|Which university did you go to?|你讀哪一所大學？|ˏjunəˋvɝsətɪ|a high-level educational institution; college
easily|副詞|容易地|You can easily find it on the map.|你可以在地圖上輕易找到它。|ˋizəlɪ|without difficulty
agency|名詞|代辦處、機構|I booked it through a travel agency.|我透過旅行社預訂的。|ˋedʒənsɪ|a business that provides some service for others
dollar|名詞|元、美元|It only costs one dollar.|只要一美元。|ˋdɑlɚ|a basic unit of money equal to 100 cent
garden|名詞|花園|She grows roses in her garden.|她在花園裡種玫瑰。|ˋgɑrdən|the ground outside a house where plants grow
fix|動詞|修理；固定|Can you fix my bike?|你可以修我的腳踏車嗎？|fɪks|to make something work again
ahead|副詞|在前面、提前|The road ahead is closed.|前面的路封閉了。|əˋhɛd|in or toward the front
cross|動詞|穿越；（名詞）十字|Be careful when you cross the street.|過馬路要小心。|krɔs|to go from one side to the other
yeah|感嘆詞|（口語）對、好|Yeah, that sounds good.|好啊，聽起來不錯。|jæ|yes (informal)
candidate|名詞|候選人、應徵者|She is the best candidate for the job.|她是這份工作的最佳人選。|ˋkændəˏdet|a person being considered for a job or position
weight|名詞|重量、體重|I lost some weight this summer.|我今年夏天瘦了一些。|wet|how heavy something is
legal|形容詞|合法的、法律的|Is it legal to park here?|在這裡停車合法嗎？|ˋligəl|allowed by law; about the law
proposal|名詞|提案|The boss liked my proposal.|主管喜歡我的提案。|prəˋpozəl|a plan offered for others to decide on
version|名詞|版本|You need the latest version of the app.|你需要最新版的應用程式。|ˋvɝʒən|one form of something that has other forms
conversation|名詞|對話、談話|We had a nice conversation.|我們聊得很愉快。|ˏkɑnvɚˋseʃən|a talk between two or more people
somebody|代名詞|某人|Somebody took my umbrella.|有人拿走了我的傘。|ˋsʌmˏbɑdɪ|person who is not known or named
pound|名詞|磅；英鎊|I need a pound of beef.|我需要一磅牛肉。|paʊnd|a unit of weight, about 454 grams
magazine|名詞|雜誌|I read a magazine on the plane.|我在飛機上看雜誌。|ˏmægəˋzin|a weekly or monthly book of stories and pictures
shape|名詞|形狀|What shape is the table?|那張桌子是什麼形狀？|ʃep|outer form of something, what it looks like
sea|名詞|海|We swam in the sea.|我們在海裡游泳。|si|a place with a large amount of salt water
immediately|副詞|立刻|Please call me immediately.|請立刻打電話給我。|ɪˋmidɪɪtlɪ|right now; without any delay
welcome|形容詞|受歡迎的；（動詞）歡迎|You are always welcome here.|這裡隨時歡迎你。|ˋwɛlkəm|gladly received; that people are happy to see
smile|動詞|微笑；（名詞）微笑|She smiled at me.|她對我微笑。|smaɪl|to turn up the corners of your mouth when happy
communication|名詞|溝通|Good communication is important at work.|良好的溝通在工作上很重要。|kəˏmjunəˋkeʃən|the act of sharing information with others
agent|名詞|代理人、專員|Our travel agent found a cheaper flight.|我們的旅行專員找到更便宜的班機。|ˋedʒənt|a person who arranges things for others
traditional|形容詞|傳統的|We ate a traditional breakfast.|我們吃了傳統早餐。|trəˋdɪʃənəl|following old customs
replace|動詞|取代、更換|I need to replace the battery.|我需要更換電池。|rɪˋples|to put a new thing in place of an old one
judge|動詞|判斷；（名詞）法官|Don't judge a book by its cover.|不要以貌取人。|dʒʌdʒ|to form an opinion about someone or something
herself|代名詞|她自己|She taught herself to play the guitar.|她自學彈吉他。|hɚˋsɛlf|the same girl or woman who did the action
suddenly|副詞|突然|Suddenly, the lights went out.|突然間，燈熄了。|ˋsʌdənlɪ|in an unexpected or very quick manner
generation|名詞|世代|My generation grew up with the internet.|我這一代是跟著網路長大的。|ˏdʒɛnəˋreʃən|people born and living at about the same time
estimate|動詞|估計；（名詞）估計|I estimate it will take two hours.|我估計要兩小時。|ˋɛstəˏmet|to guess a cost, size, or time
favorite|形容詞|最喜歡的|Blue is my favorite color.|藍色是我最喜歡的顏色。|ˋfevərɪt|most liked; best loved
difficulty|名詞|困難|I had difficulty sleeping.|我睡不太著。|ˋdɪfɪkəltɪ|a problem in doing something
purchase|動詞|購買；（名詞）購買|You can purchase tickets online.|你可以在網路上購票。|ˋpɝtʃəs|to buy something; to get by paying money for it
shoot|動詞|射擊；拍攝|They will shoot the film in Taipei.|他們會在台北拍攝這部電影。|ʃut|to film or photograph something; to fire a gun
announce|動詞|宣布|They will announce the winner tomorrow.|他們明天會宣布得獎者。|əˋnaʊns|to tell the public about something
unless|連接詞|除非|I won't go unless you come with me.|除非你陪我，不然我不去。|ənˋlɛs|if not; except if
independent|形容詞|獨立的|She is a very independent child.|她是個很獨立的孩子。|ˏɪndɪˋpɛndənt|able to do things without help from others
recommend|動詞|推薦|What do you recommend?|你推薦什麼？|ˏrɛkəˋmɛnd|to say that something is good to choose
survey|名詞|調查、問卷|Please take a minute to fill out this survey.|請花一分鐘填寫這份問卷。|ˋsɝve|a set of questions to find out what people think
majority|名詞|大多數|The majority of people agreed.|大多數人都同意。|məˋdʒɔrətɪ|the amount that is more than half of a group
stick|動詞|堅持（stick to）；黏；（名詞）棍子|Stick to your plan.|堅持你的計畫。|stɪk|to keep to a plan; to fix with glue
request|名詞|請求；（動詞）請求|I have one small request.|我有個小小的請求。|rɪˋkwɛst|the act of asking for something
rich|形容詞|富有的；豐富的|If I were rich, I would travel more.|如果我很有錢，我會多去旅行。|rɪtʃ|having a lot of money, possessions, or resources
wind|名詞|風|The wind is very strong today.|今天風很大。|wɪnd|air that moves outside
none|代名詞|一個也沒有|None of my friends like fishing.|我的朋友沒有一個喜歡釣魚。|nʌn|not one of a group; not at all or in no way
exchange|動詞|交換；兌換|Can I exchange this for a bigger size?|我可以換大一號嗎？|ɪksˋtʃendʒ|to give something back and get another thing
budget|名詞|預算|What is your budget for the trip?|你這趟旅行的預算是多少？|ˋbʌdʒɪt|the amount of money planned to be spent on something
famous|形容詞|有名的|This street is famous for its food.|這條街以美食聞名。|ˋfeməs|widely known; recognized by many people
blood|名詞|血|I had a blood test this morning.|我今天早上抽了血。|blʌd|red liquid in the bodies of people and animals
appropriate|形容詞|適當的|Jeans are not appropriate for the wedding.|穿牛仔褲去婚禮不適當。|əˋproprɪɪt|right or suitable for some situation or purpose
block|名詞|街區；（動詞）堵住|The bank is two blocks away.|銀行在兩個街區外。|blɑk|the distance between two streets in a city
warm|形容詞|溫暖的|This coat is very warm.|這件外套很暖和。|wɔrm|slightly hot; not very hot
count|動詞|數；算數|Count to ten before you answer.|回答之前先數到十。|kaʊnt|to say numbers in order; to find the total
scene|名詞|場景、現場|The last scene of the movie was sad.|電影的最後一幕很悲傷。|sin|one part of a movie or play
writer|名詞|作家|He is a famous writer.|他是有名的作家。|ˋraɪtɚ|a professional who writes books, articles, etc
content|名詞|內容|The content of the course is useful.|課程內容很實用。|ˋkɑntɛnt|the information or ideas in something
prevent|動詞|預防、阻止|Washing your hands can prevent illness.|洗手可以預防疾病。|prɪˋvɛnt|to stop something from happening or existing
safe|形容詞|安全的|Is it safe to walk here at night?|晚上走這裡安全嗎？|sef|being out of danger
invite|動詞|邀請|How many people did you invite?|你邀請了多少人？|ɪnˋvaɪt|to ask someone to go somewhere or do something
mix|動詞|混合|Mix the eggs and the sugar.|把蛋和糖混合。|mɪks|to combine two or more things to make one
element|名詞|要素|Trust is a key element of friendship.|信任是友誼的關鍵要素。|ˋɛləmənt|an essential or particular part of something
effective|形容詞|有效的|This is an effective way to learn.|這是有效的學習方法。|ɪˋfɛktɪv|working well; giving the result you want
correct|形容詞|正確的；（動詞）改正|Is this answer correct?|這個答案正確嗎？|kəˋrɛkt|true or accurate
medical|形容詞|醫療的|He needs medical help.|他需要醫療協助。|ˋmɛdɪkəl|of or relating to physical health or medicine
admit|動詞|承認|I admit that I was wrong.|我承認我錯了。|ədˋmɪt|to agree that something bad is true
beat|動詞|打敗；打|They beat us in the final game.|他們在決賽中打敗了我們。|bit|to win against another person or team; defeat
telephone|名詞|電話|The telephone rang twice.|電話響了兩聲。|ˋtɛləˏfon|a machine used to talk to someone who is far away
copy|名詞|副本；（動詞）複製|Can you make a copy of this?|你可以把這個影印一份嗎？|ˋkɑpɪ|something made to look the same as another
committee|名詞|委員會|The committee meets once a month.|委員會每個月開一次會。|kəˋmɪtɪ|a group of people who do or decide something
aware|形容詞|意識到的|Are you aware of the risks?|你知道有哪些風險嗎？|əˋwɛr|knowing or feeling that something exists
advice|名詞|建議|Can I give you some advice?|我可以給你一些建議嗎？|ədˋvaɪs|what someone tells you that you should do
handle|動詞|處理；（名詞）把手|I can handle it myself.|我可以自己處理。|ˋhændəl|to deal with something
glass|名詞|玻璃；玻璃杯|Would you like a glass of wine?|你想來杯葡萄酒嗎？|glæs|a container for drinking; hard, clear material
trial|名詞|試用；審判|There is a free trial for one month.|有一個月的免費試用。|ˋtraɪəl|a test to see if something is good
stress|名詞|壓力|Music helps me deal with stress.|音樂幫助我面對壓力。|strɛs|worry caused by problems or too much work
radio|名詞|收音機、廣播|I listen to the radio in the car.|我在車上聽廣播。|ˋredɪˏo|a machine for listening to programs
administration|名詞|行政、管理|She works in school administration.|她從事學校行政工作。|ədˏmɪnəˋstreʃən|the work of running something (e.g., a business)
complex|形容詞|複雜的|The rules are very complex.|規則非常複雜。|kəmˋplɛks|difficult, not easy to understand or explain
text|名詞|文字；簡訊|Send me a text when you arrive.|到了傳個簡訊給我。|tɛkst|a written message sent by phone
context|名詞|上下文、背景|You can guess the word from the context.|你可以從上下文猜出這個字。|ˋkɑntɛkst|the words or facts around something
ride|動詞|騎、搭乘|Can you ride a bike?|你會騎腳踏車嗎？|raɪd|to sit on something and travel on it
directly|副詞|直接地|You can ask him directly.|你可以直接問他。|dəˋrɛktlɪ|with nobody or nothing in between
heavy|形容詞|重的；大量的|This box is too heavy for me.|這個箱子對我來說太重了。|ˋhɛvɪ|having a lot of weight
remove|動詞|移除、脫掉|Please remove your shoes.|請脫鞋。|rɪˋmuv|to take something off or away
conduct|動詞|進行|They conducted a survey last month.|他們上個月進行了一項調查。|kənˋdʌkt|to carry out or do something
equipment|名詞|設備|The gym has new equipment.|健身房有新設備。|ɪˋkwɪpmənt|tools or materials used to perform a task
otherwise|副詞|否則|Hurry, otherwise we'll be late.|快點，否則我們會遲到。|ˋʌðɚˏwaɪz|if not
title|名詞|標題；職稱|What is the title of the book?|這本書的書名是什麼？|ˋtaɪtəl|the name of a book, movie, or song
extra|形容詞|額外的|Is there an extra charge?|有額外的費用嗎？|ˋɛkstrə|more than necessary; additional
executive|名詞|主管、高階管理者|She is an executive at a big company.|她是大公司的主管。|ɪgˋzɛkjətɪv|a senior manager in a business or organization
chair|名詞|椅子|This chair is not comfortable.|這張椅子不舒服。|tʃɛr|a piece of furniture for one person to sit on
expensive|形容詞|貴的|This watch is too expensive.|這支手錶太貴了。|ɪkˋspɛnsɪv|costing a lot of money
sample|名詞|樣品|Can I have a free sample?|可以給我一份免費樣品嗎？|ˋsæmpəl|a small amount that shows what something is like
sex|名詞|性別；性|We don't know the sex of the baby yet.|我們還不知道寶寶的性別。|sɛks|the state of being male or female
deliver|動詞|遞送|Can you deliver it to my house?|你們可以送到我家嗎？|dɪˋlɪvɚ|to take something to a person or place
video|名詞|影片|I watched a funny video.|我看了一部好笑的影片。|ˋvɪdɪo|a recording of moving pictures and sound
connection|名詞|連線；關聯|The internet connection is slow.|網路連線很慢。|kəˋnɛkʃən|something that joins things together
primary|形容詞|主要的；初級的|My primary goal is to stay healthy.|我的主要目標是保持健康。|ˋpraɪˏmɛrɪ|most important, most basic or essential
weather|名詞|天氣|How is the weather today?|今天天氣如何？|ˋwɛðɚ|whether it is raining, sunny, cold, etc., outside
collect|動詞|收集；領取|He collects old stamps.|他收集舊郵票。|kəˋlɛkt|to gather things/people together in one place
inform|動詞|通知|Please inform me of any changes.|有任何變動請通知我。|ɪnˋfɔrm|to give information or facts about something
principle|名詞|原則|Honesty is an important principle for me.|誠實是我很重要的原則。|ˋprɪnsəpəl|a strong belief that guides your actions
straight|副詞|直直地；（形容詞）直的|Go straight and turn right.|直走，然後右轉。|stret|in a line, without turning
appeal|動詞|吸引；呼籲|This idea doesn't appeal to me.|這個想法不吸引我。|əˋpil|to be interesting or attractive to someone
highly|副詞|非常、高度地|I highly recommend this book.|我非常推薦這本書。|ˋhaɪlɪ|more than usual; to a great degree
trust|動詞|信任；（名詞）信任|You can trust me.|你可以信任我。|trʌst|to be confident that someone is honest and reliable
wonderful|形容詞|很棒的|We had a wonderful evening.|我們度過了美好的夜晚。|ˋwʌndɚfəl|producing feelings of enjoyment or delight
flat|形容詞|（輪胎）沒氣的；平的|I have a flat tire.|我的輪胎沒氣了。|flæt|(of a tire) without air; level
absolutely|副詞|絕對地、完全地|You are absolutely right.|你說得完全正確。|ˏæbsəˋlutlɪ|completely; totally; very
flow|動詞|流動；（名詞）流動|The river flows into the sea.|這條河流入大海。|flo|to move steadily and easily in a certain direction
fair|形容詞|公平的|That's not fair!|這不公平！|fɛr|treating all people the same way
additional|形容詞|額外的|There is no additional cost.|沒有額外費用。|əˋdɪʃənəl|further or added
responsible|形容詞|負責任的|Who is responsible for this?|這件事由誰負責？|rɪˋspɑnsəbəl|having the duty of dealing with something
farm|名詞|農場|My uncle has a small farm.|我叔叔有一座小農場。|fɑrm|land used for growing crops or raising animals
collection|名詞|收藏|He has a large collection of records.|他收藏了很多唱片。|kəˋlɛkʃən|a group of similar things gathered as a hobby
hang|動詞|掛；（hang out）閒晃|You can hang your coat here.|你可以把外套掛在這裡。|hæŋ|to fix something at the top so it does not fall
negative|形容詞|負面的|Don't be so negative.|別這麼負面。|ˋnɛgətɪv|bad; expecting bad things
band|名詞|樂團；帶子|What is your favorite band?|你最喜歡哪個樂團？|bænd|a group of people who work together (e.g., play music)
relative|名詞|親戚；（形容詞）相對的|I visited a relative last weekend.|我上週末去拜訪一位親戚。|ˋrɛlətɪv|a member of your family
tour|名詞|旅遊、導覽|We took a tour of the city.|我們參加了城市導覽。|tʊr|a journey to visit several places for pleasure
alternative|名詞|替代方案|Is there an alternative to this plan?|這個計畫有替代方案嗎？|ɔlˋtɝnətɪv|another choice
software|名詞|軟體|I need to update the software.|我需要更新軟體。|ˋsɔftˏwɛr|programs that run on a computer
pair|名詞|一雙、一對|I bought a pair of gloves.|我買了一雙手套。|pɛr|two of the same thing (e.g., socks)
ship|名詞|船；（動詞）運送|The ship leaves at noon.|船中午出發。|ʃɪp|a large boat
attitude|名詞|態度|I like your positive attitude.|我喜歡你積極的態度。|ˋætəˏtud|a way you act, think, and feel about something
cheap|形容詞|便宜的|We found a cheap hotel.|我們找到一家便宜的飯店。|tʃip|not costing a lot of money
double|形容詞|雙倍的、雙人的|I'd like a double room, please.|我要一間雙人房。|ˋdʌbəl|for two people; twice as much
leg|名詞|腿|He hurt his leg playing football.|他踢足球時傷了腿。|lɛg|the part of the body used for walking
observe|動詞|觀察；遵守|We observe the stars at night.|我們晚上觀察星星。|əbˋzɝv|to watch something carefully
sentence|名詞|句子|Please read this sentence aloud.|請大聲念這個句子。|ˋsɛntəns|a group of words that makes a full statement
print|動詞|列印|Can I print this here?|我可以在這裡列印嗎？|prɪnt|to put words or pictures on paper with a machine
progress|名詞|進步、進展|You are making good progress.|你進步很多。|ˋprɑgrɛs|movement toward a goal
truth|名詞|真相|Please tell me the truth.|請告訴我真相。|truθ|the real facts about something
nobody|代名詞|沒有人|Nobody answered the door.|沒有人來應門。|ˋnoˏbɑdɪ|no person; no one; not any person
examine|動詞|檢查、檢驗|The doctor examined my throat.|醫生檢查了我的喉嚨。|ɪgˋzæmɪn|to look at something very carefully
lay|動詞|放置、鋪設|Please lay the baby on the bed.|請把寶寶放在床上。|le|to put or set something down in a flat position
speed|名詞|速度|What is the top speed of this car?|這台車最快能跑多快？|spid|how fast something moves
politics|名詞|政治|We never talk about politics at dinner.|我們吃晚餐時從不談政治。|ˋpɑləˏtɪks|the activities of governments and leaders
reply|動詞|回覆；（名詞）回覆|Please reply by Friday.|請在星期五前回覆。|rɪˋplaɪ|to answer
display|動詞|展示；（名詞）展示|The shop displays shoes in the window.|這家店在櫥窗展示鞋子。|dɪˋsple|to put things where people can see them
transfer|動詞|轉帳；轉乘；調動|I need to transfer some money.|我需要轉一些錢。|trænsˋfɝ|to move something from one place to another
perfect|形容詞|完美的|The weather is perfect for a walk.|這種天氣最適合散步。|ˋpɝfɪkt|so good that it cannot be better
slightly|副詞|稍微|This one is slightly cheaper.|這個稍微便宜一點。|ˋslaɪtlɪ|a little
overall|形容詞|整體的；（副詞）整體來說|My overall impression was good.|我的整體印象很好。|ˋovɚˏɔl|including everything; general
intend|動詞|打算|I intend to finish this today.|我打算今天完成這個。|ɪnˋtɛnd|to plan or want to do something
user|名詞|使用者|Each user needs a password.|每位使用者都需要密碼。|ˋjuzɚ|a person that uses a service or thing (e.g., a website)
respond|動詞|回應|He didn't respond to my message.|他沒有回應我的訊息。|rɪˋspɑnd|to say or write to answer the question
dinner|名詞|晚餐|What's for dinner?|晚餐吃什麼？|ˋdɪnɚ|the main meal of the day, eaten in the evening
slow|形容詞|慢的|The service was very slow.|服務非常慢。|slo|moving or happening without speed; not fast
regular|形容詞|規律的；一般的|Regular exercise keeps you healthy.|規律運動讓你保持健康。|ˋrɛgjəlɚ|done often, at the same times
physical|形容詞|身體的、實體的|Physical health is important.|身體健康很重要。|ˋfɪzɪkəl|of the body
apart|副詞|分開|They live far apart.|他們住得很遠。|əˋpɑrt|separated by an amount of time or space
suit|名詞|西裝；（動詞）適合|He wore a dark suit.|他穿了一套深色西裝。|sut|a jacket and pants made to be worn together
federal|形容詞|聯邦的|He works for the federal government.|他在聯邦政府工作。|ˋfɛdərəl|of the central government of a country
reveal|動詞|透露、揭露|She wouldn't reveal her age.|她不願透露年齡。|rɪˋvil|to make known, to show or prove
percentage|名詞|百分比|What percentage of students passed?|有多少比例的學生及格？|pɚˋsɛntɪdʒ|a part of a whole divided into hundredths
peace|名詞|和平；平靜|I just want some peace and quiet.|我只想要安靜一下。|pis|a state of quiet; a time without war
status|名詞|狀態；地位|You can check the status of your order.|你可以查詢訂單的狀態。|ˋstetəs|the stage something has reached; a position
crime|名詞|犯罪|There is very little crime here.|這裡的犯罪非常少。|kraɪm|the act that is against the law; murder, theft, etc
decline|動詞|下降；婉拒|Sales began to decline last year.|銷售從去年開始下降。|dɪˋklaɪn|to become smaller or worse
decade|名詞|十年|We have been friends for a decade.|我們當朋友十年了。|ˋdɛked|a period of 10 years
launch|動詞|推出、發射|They will launch a new phone in May.|他們五月會推出新手機。|lɔntʃ|to put out a new product; to send up a rocket
warn|動詞|警告|I warn you, the soup is hot.|我先提醒你，湯很燙。|wɔrn|to tell someone about possible danger
consumer|名詞|消費者|Consumers want lower prices.|消費者想要更低的價格。|kənˋsumɚ|a person who uses goods or services; individual buyer
favor|名詞|幫忙、恩惠|Can you do me a favor?|你可以幫我一個忙嗎？|ˋfevɚ|a helpful act of kindness
dry|形容詞|乾的；（動詞）弄乾|My skin is very dry in winter.|我的皮膚冬天很乾。|draɪ|without water; not wet
partner|名詞|夥伴；伴侶|She is my business partner.|她是我的事業夥伴。|ˋpɑrtnɚ|someone you do business or live with
institution|名詞|機構|The bank is a respected institution.|這家銀行是受人敬重的機構。|ˏɪnstɪˋtuʃən|an organization created for a particular cause or purpose
spot|名詞|地點；斑點|This is a great spot for lunch.|這裡是吃午餐的好地點。|spɑt|a place
horse|名詞|馬|Have you ever ridden a horse?|你騎過馬嗎？|hɔrs|a large animal with 4 legs used for riding
eventually|副詞|最後、終究|We eventually found a parking space.|我們最後找到了停車位。|ɪˋvɛntʃuəlɪ|finally
heat|名詞|熱；（動詞）加熱|I can't sleep in this heat.|這麼熱，我睡不著。|hit|the quality of being hot
excite|動詞|使興奮|New ideas always excite me.|新點子總是讓我興奮。|ɪkˋsaɪt|to make someone feel happy and interested
reader|名詞|讀者|My daughter is a fast reader.|我女兒看書很快。|ˋridɚ|a person who reads written or printed materials
importance|名詞|重要性|I understand the importance of sleep.|我了解睡眠的重要性。|ɪmˋpɔrtəns|the quality of being important
distance|名詞|距離|The distance is only two miles.|距離只有兩英里。|ˋdɪstəns|the amount of space between two places or things
guide|名詞|導遊；指南；（動詞）引導|Our guide spoke perfect English.|我們的導遊英文說得很好。|gaɪd|a person who shows visitors around
grant|名詞|補助金；（動詞）准許|She got a grant to study abroad.|她拿到出國讀書的補助金。|grænt|money given for a special purpose
taxi|名詞|計程車|Let's take a taxi.|我們搭計程車吧。|ˋtæksɪ|a car with a driver that you pay to take you somewhere
feed|動詞|餵|Did you feed the cat?|你餵貓了嗎？|fid|to give food (e.g., to an animal or a baby)
pain|名詞|疼痛|I have a pain in my back.|我的背很痛。|pen|a strong feeling of hurt or discomfort
sector|名詞|產業部門、領域|He works in the public sector.|他在公部門工作。|ˋsɛktɚ|one part of a country's economy
mistake|名詞|錯誤|Sorry, that was my mistake.|抱歉，那是我的錯。|mɪˋstek|something done wrong; an error
ensure|動詞|確保|Please ensure that the door is locked.|請確保門有鎖好。|ɪnˋʃʊr|to make something sure, certain, or safe
satisfy|動詞|使滿意|It is hard to satisfy everyone.|很難讓每個人都滿意。|ˋsætɪsˏfaɪ|to give someone what they want or need
chief|形容詞|主要的；（名詞）首長|What is the chief reason for the delay?|延誤的主要原因是什麼？|tʃif|most important one
cool|形容詞|涼爽的；酷的|The evenings are cool here.|這裡的晚上很涼爽。|kul|almost cold; not warm or hot
expert|名詞|專家|She is an expert on wine.|她是葡萄酒專家。|ˋɛkspɚt|a skillful person with special knowledge
wave|名詞|波浪；（動詞）揮手|The waves are very big today.|今天的浪很大。|wev|a raised line of water on the sea
south|名詞|南方|Kaohsiung is in the south of Taiwan.|高雄在台灣的南部。|saʊθ|the direction that is the opposite of north
labor|名詞|勞動、勞力|The price includes parts and labor.|價格包含零件和工錢。|ˋlebɚ|work, especially with your hands
surface|名詞|表面|The surface of the table is smooth.|桌子的表面很光滑。|ˋsɝfɪs|the top or outside part of something
library|名詞|圖書館|I study at the library on Sundays.|我星期天在圖書館讀書。|ˋlaɪˏbrɛrɪ|a place where books and other media are kept
excellent|形容詞|極好的|Your English is excellent.|你的英文非常好。|ˋɛksələnt|extremely good
edge|名詞|邊緣|Don't stand near the edge.|不要站在邊緣附近。|ɛdʒ|the part farthest from the middle
camp|動詞|露營；（名詞）營地|We camp by the lake every summer.|我們每年夏天都在湖邊露營。|kæmp|to sleep outdoors in a tent
audience|名詞|觀眾、聽眾|The audience loved the show.|觀眾很喜歡這場表演。|ˋɔdɪəns|the people who watch or listen to a show
lift|動詞|抬起；（名詞）電梯（英式）|Can you help me lift this table?|可以幫我抬這張桌子嗎？|lɪft|to move something to a higher position
procedure|名詞|程序|What is the procedure for getting a visa?|辦簽證的程序是什麼？|prəˋsidʒɚ|the usual or standard way in which something is done
email|名詞|電子郵件|I'll send you an email.|我會寄電子郵件給你。|ɪˋmel|a message sent from one computer or phone to another
global|形容詞|全球的|Climate change is a global problem.|氣候變遷是全球性的問題。|ˋglobəl|concerning, affecting, or involving the entire world
struggle|動詞|掙扎、努力應付|I struggle to get up early.|早起對我來說很困難。|ˋstrʌgəl|to try very hard to do something difficult
advertise|動詞|打廣告|They advertise on television.|他們在電視上打廣告。|ˋædvɚˏtaɪz|to show how good a product is, to make people buy
select|動詞|挑選|Please select a language.|請選擇語言。|səˋlɛkt|to choose from a group, something most suitable
surround|動詞|圍繞|Mountains surround the town.|群山圍繞著這個小鎮。|səˋraʊnd|to be on every side of something
extent|名詞|程度|I agree with you to some extent.|我在某種程度上同意你。|ɪkˋstɛnt|how much; how far something goes
river|名詞|河|We had a picnic by the river.|我們在河邊野餐。|ˋrɪvɚ|a wide line of water that runs to the sea
annual|形容詞|每年的|The annual meeting is in March.|年度會議在三月。|ˋænjuəl|happening once a year, or every year
fully|副詞|完全地|The hotel is fully booked.|飯店全都訂滿了。|ˋfʊlɪ|completely or entirely
contrast|名詞|對比|There is a big contrast between them.|他們之間有很大的對比。|ˋkɑntræst|a clear difference between two things
roll|動詞|滾動；（名詞）一捲|The ball rolled under the car.|球滾到車子底下。|rol|to move along a surface by turning many times
reality|名詞|現實|In reality, it is not that easy.|現實中沒有那麼容易。|rɪˋælətɪ|what is true, not what is imagined
photograph|名詞|照片|This is an old photograph of my family.|這是我家人的舊照片。|ˋfotəˏgræf|a picture made with a camera
artist|名詞|藝術家|The artist lives near the sea.|這位藝術家住在海邊。|ˋɑrtɪst|a person who makes art, such as paintings
conflict|名詞|衝突|I try to avoid conflict at work.|我在工作上盡量避免衝突。|ˋkɑnflɪkt|a fight or serious disagreement
entire|形容詞|整個的|I spent the entire day in bed.|我整天都躺在床上。|ɪnˋtaɪr|complete or full; with no part left out; whole
presence|名詞|出席、存在|Your presence means a lot to me.|你能出席對我意義重大。|ˋprɛzəns|the fact of being in a place
crowd|名詞|人群|I lost my son in the crowd.|我在人群中和兒子走散了。|kraʊd|a large group of people together in one place
corner|名詞|角落、轉角|There is a bakery on the corner.|轉角有一家麵包店。|ˋkɔrnɚ|the place where two streets or lines meet
gas|名詞|汽油；瓦斯|We need to stop for gas.|我們需要停下來加油。|gæs|fuel for cars; a substance like air
shift|名詞|輪班；（動詞）轉移|I'm working the night shift this week.|我這週上夜班。|ʃɪft|a set period of work
net|名詞|網子；（形容詞）淨的|The ball went into the net.|球進了網。|nɛt|material with holes, used in sports or fishing
category|名詞|類別|Which category does this belong to?|這屬於哪一個類別？|ˋkætəˏgɔrɪ|a group of things that are alike in some way
secretary|名詞|祕書|My secretary will call you back.|我的祕書會回電給你。|ˋsɛkrəˏtɛrɪ|an office worker who helps with letters and calls
defense|名詞|防禦；辯護|The team has a strong defense.|這支球隊的防守很強。|dɪˋfɛns|the process of protecting something from attack
quick|形容詞|快的|Can I ask a quick question?|我可以很快問個問題嗎？|kwɪk|using very little time; moving far in little time
cook|動詞|煮；（名詞）廚師|I cook at home most nights.|我大多在家煮晚餐。|kʊk|to heat food until it is ready to eat
spread|動詞|塗抹；散布|Spread some butter on the bread.|在麵包上塗一些奶油。|sprɛd|to put a layer of something over a surface
nuclear|形容詞|核能的|They closed the nuclear power plant.|他們關閉了核電廠。|ˋnuklɪɚ|using the energy from splitting atoms
scale|名詞|磅秤；規模|The kitchen scale is broken.|廚房的磅秤壞了。|skel|a device for weighing things
driver|名詞|司機|The taxi driver was very helpful.|計程車司機很熱心。|ˋdraɪvɚ|a person who drives a vehicle
ball|名詞|球|Kick the ball to me.|把球踢給我。|bɔl|a small round object often used in a game or sport
cry|動詞|哭|Sad movies always make me cry.|悲傷的電影總是讓我哭。|kraɪ|to have tears come from your eyes
introduction|名詞|介紹；引言|Let me give a short introduction.|讓我做個簡短的介紹。|ˏɪntrəˋdʌkʃən|a short talk or text before the main part
requirement|名詞|要求、必要條件|English is a requirement for this job.|英文是這份工作的必要條件。|rɪˋkwaɪrmənt|something that is a necessity
north|名詞|北方|The airport is north of the city.|機場在城市的北邊。|nɔrθ|the direction on your left when you face the sunrise
confirm|動詞|確認|I'd like to confirm my reservation.|我想確認我的預約。|kənˋfɝm|to say or show that something is certain
senior|形容詞|資深的；年長的|She is a senior manager.|她是資深經理。|ˋsinjɚ|higher in position; older
photo|名詞|照片|Can I take a photo here?|這裡可以拍照嗎？|ˋfoto|a picture taken by a camera
refuse|動詞|拒絕|He refused to answer my question.|他拒絕回答我的問題。|rɪˋfjuz|to say that you will not accept something
transport|名詞|運輸；（動詞）運送|Public transport here is cheap.|這裡的大眾運輸很便宜。|ˋtrænspɔrt|the moving of people or things by vehicle
emerge|動詞|出現、浮現|The sun emerged from behind the clouds.|太陽從雲後面露了出來。|ɪˋmɝdʒ|to come out from behind or inside something
map|名詞|地圖|Can you show me on the map?|你可以在地圖上指給我看嗎？|mæp|a picture showing the geography of an area
concept|名詞|概念|It is a simple concept.|這是個簡單的概念。|ˋkɑnsɛpt|an idea about what something is or how it works
island|名詞|島|Taiwan is a beautiful island.|台灣是座美麗的島。|ˋaɪlənd|an area of land that is surrounded by water
reform|名詞|改革|The country needs education reform.|這個國家需要教育改革。|rɪˋfɔrm|a change made to improve a system
neither|限定詞|兩者都不|Neither answer is correct.|兩個答案都不正確。|ˋniðɚ|not one or the other; not either; none of two things
football|名詞|足球；美式足球|He plays football after school.|他放學後踢足球。|ˋfʊtˏbɔl|a sport in which two teams kick a ball into goals
survive|動詞|存活、撐過|Did anyone survive the accident?|有人在事故中生還嗎？|sɚˋvaɪv|to continue to live despite illness or trouble
flight|名詞|班機|My flight was delayed.|我的班機延誤了。|flaɪt|a trip by plane
left|形容詞|左邊的|Raise your left hand.|舉起你的左手。|lɛft|on the side of your body where your heart is
solve|動詞|解決|We need to solve this problem.|我們需要解決這個問題。|sɑlv|to find a way to deal with a problem
neighbor|名詞|鄰居|My neighbor has three cats.|我鄰居有三隻貓。|ˋnebɚ|a person who lives, or is near, you
background|名詞|背景|Tell me about your background.|跟我說說你的背景。|ˋbækˏgraʊnd|a person's family, education, and past work
technique|名詞|技巧、技術|This is a new cooking technique.|這是新的烹飪技巧。|tɛkˋnik|a way of doing by using special knowledge or skill
traffic|名詞|交通、車流|Sorry I'm late. The traffic was heavy.|抱歉遲到了，路上塞車。|ˋtræfɪk|the cars and other vehicles on a road
improvement|名詞|改善|I can see a big improvement.|我看得出有很大的進步。|ɪmˋpruvmənt|an addition or change that makes something better
tool|名詞|工具|A phone is a useful learning tool.|手機是實用的學習工具。|tul|a device used to make things (e.g., a hammer or driver)
consequence|名詞|後果|You have to accept the consequences.|你必須承擔後果。|ˋkɑnsəkwəns|an outcome of an event; result
circumstance|名詞|情況、環境|Under the circumstances, we had no choice.|在這種情況下，我們別無選擇。|ˋsɝkəmˏstæns|a condition or fact that affects a situation
smoke|動詞|抽菸；（名詞）煙|You can't smoke here.|這裡不能抽菸。|smok|to breathe in from a cigarette
reaction|名詞|反應|What was his reaction to the news?|他聽到消息有什麼反應？|rɪˋækʃən|what you feel or do because of something
rain|名詞|雨；（動詞）下雨|The rain stopped an hour ago.|雨一小時前停了。|ren|drops of water that fall out of clouds in the sky
busy|形容詞|忙碌的|Are you busy tomorrow?|你明天忙嗎？|ˋbɪzɪ|working hard doing something; full of activity
lesson|名詞|課；教訓|I have a piano lesson at four.|我四點有鋼琴課。|ˋlɛsən|a time when you are taught something
brain|名詞|大腦|Sleep helps your brain rest.|睡眠幫助大腦休息。|bren|a part of the head that thinks and controls your body
mass|形容詞|大量的；（名詞）質量|These toys are for the mass market.|這些玩具是針對大眾市場的。|mæs|involving a large number of people
funny|形容詞|好笑的；奇怪的|She told me a funny story.|她跟我說了一個好笑的故事。|ˋfʌnɪ|causing laughter; amusing
contribute|動詞|貢獻、出（力、錢）|Everyone should contribute ideas.|每個人都應該提出想法。|kənˋtrɪbjut|to give something to help others
failure|名詞|失敗|Don't be afraid of failure.|不要害怕失敗。|ˋfeljɚ|the act or result of not achieving your goals
schedule|名詞|行程、時間表|My schedule is full this week.|我這週行程滿了。|ˋskɛdʒul|a plan of what you will do and when
speaker|名詞|講者；喇叭|The first speaker was very interesting.|第一位講者很有趣。|ˋspikɚ|a person who makes a speech before a group
bottom|名詞|底部|Sign at the bottom of the page.|在頁面底部簽名。|ˋbɑtəm|lowest part of something; part on which it rests
adopt|動詞|採用；領養|They want to adopt a child.|他們想領養孩子。|əˋdɑpt|to take another person's child as your own
combine|動詞|結合|Combine the flour and the eggs.|把麵粉和蛋混在一起。|kəmˋbaɪn|to mix things together
mountain|名詞|山|We climbed the mountain in four hours.|我們四小時爬上了那座山。|ˋmaʊntən|a very high piece of land, higher than a hill
waste|動詞|浪費；（名詞）浪費|Don't waste your time.|別浪費時間。|west|to use too much of something, or use it badly
hide|動詞|躲藏、隱藏|The cat likes to hide under the sofa.|貓喜歡躲在沙發底下。|haɪd|to go or put something where nobody can see it
marriage|名詞|婚姻|They have a happy marriage.|他們的婚姻很幸福。|ˋmærɪdʒ|a formal relationship between a husband and a wife
ticket|名詞|票；罰單|How much is a ticket?|一張票多少錢？|ˋtɪkɪt|a piece of paper that lets you enter or use something
meal|名詞|一餐|Dinner is my favorite meal.|晚餐是我最喜歡的一餐。|mil|food that you eat at one time, such as dinner
colleague|名詞|同事|I had lunch with a colleague.|我和同事吃了午餐。|ˋkɑlɪg|someone who works with you; coworker
bag|名詞|包包、袋子|Do you need a bag?|你需要袋子嗎？|bæg|a soft container to put things in and carry with you
repeat|動詞|重複|Could you repeat that, please?|可以請你再說一次嗎？|rɪˋpit|to say something again
equal|形容詞|平等的、相等的|Cut it into two equal parts.|把它切成相等的兩份。|ˋikwəl|the same in size, amount, or number
expression|名詞|表情；表達方式|He had a strange expression on his face.|他臉上的表情很奇怪。|ɪkˋsprɛʃən|the look on a person's face
plus|介系詞|加上|Two plus three is five.|二加三等於五。|plʌs|added to
extremely|副詞|極度、非常|It's extremely cold in January.|一月非常冷。|ɪkˋstrimlɪ|in a way that is much more than usual or expected
owner|名詞|擁有者、主人|Who is the owner of this car?|這台車的車主是誰？|ˋonɚ|a person who owns or has something
plane|名詞|飛機|The plane landed safely.|飛機平安降落。|plen|an airplane
commercial|形容詞|商業的；（名詞）廣告|This is a commercial area.|這裡是商業區。|kəˋmɝʃəl|about buying and selling
lady|名詞|女士|Please help that old lady.|請幫忙那位老太太。|ˋledɪ|a polite word for a woman
duty|名詞|責任；值班|It is my duty to help you.|幫助你是我的責任。|ˋdutɪ|work required by your job or position
strength|名詞|力量；長處|Patience is her greatest strength.|耐心是她最大的長處。|strɛŋkθ|something you are good at; being strong
connect|動詞|連接|I can't connect to the internet.|我連不上網路。|kəˋnɛkt|to join or attach things together
cultural|形容詞|文化的|There are many cultural differences.|有許多文化差異。|ˋkʌltʃərəl|of a particular society's customs and beliefs
arrange|動詞|安排|Can you arrange a meeting for Monday?|你可以安排星期一開會嗎？|əˋrendʒ|to plan and organize something
scheme|名詞|計畫、方案|The city started a bike sharing scheme.|這個城市開始了共享單車計畫。|skim|an official plan or system
payment|名詞|付款|Your payment was successful.|你的付款成功了。|ˋpemənt|the amount of money that is paid for something
unfortunately|副詞|不幸地、可惜|Unfortunately, the show is sold out.|可惜，表演的票賣完了。|ʌnˋfɔrtʃənɪtlɪ|used to say something is sad or unlucky
brief|形容詞|簡短的|Please keep it brief.|請簡短說明。|brif|short; using few words
bird|名詞|鳥|A bird is singing outside.|有隻鳥在外面唱歌。|bɝd|an animal with feathers that uses wings to fly
demonstrate|動詞|示範；證明|Let me demonstrate how it works.|讓我示範怎麼使用。|ˋdɛmənˏstret|to show how something works
contribution|名詞|貢獻|Thank you for your contribution.|謝謝你的貢獻。|ˏkɑntrəˋbjuʃən|something you give or do to help
appreciate|動詞|感謝；欣賞|I really appreciate your help.|我真的很感謝你的幫忙。|əˋpriʃɪˏet|to be thankful for something
chapter|名詞|章節|Read chapter three for tomorrow.|明天前讀完第三章。|ˋtʃæptɚ|one of the main sections of a book
secret|名詞|祕密|Can you keep a secret?|你能保守祕密嗎？|ˋsikrɪt|something that you don't want others to know; private
apparently|副詞|據說、看來|Apparently, he moved to Japan.|聽說他搬去日本了。|əˋpærəntlɪ|according to what you heard; from what can be seen
novel|名詞|小說|She is writing her first novel.|她正在寫第一本小說。|ˋnɑvəl|a long story in a book
union|名詞|工會；聯盟|The workers joined a union.|工人們加入了工會。|ˋjunjən|a group of workers who join to protect their rights
burn|動詞|燃燒、燒焦|Don't burn the toast.|別把吐司烤焦了。|bɝn|to hurt or damage with fire or heat
trend|名詞|趨勢、流行|This is a new fashion trend.|這是新的時尚潮流。|trɛnd|the direction in which things are changing
initial|形容詞|最初的|My initial plan was different.|我最初的計畫不一樣。|ɪˋnɪʃəl|existing or occurring at the beginning
pleasure|名詞|愉快、榮幸|It was a pleasure to meet you.|很高興認識你。|ˋplɛʒɚ|a feeling of happiness, enjoyment, or satisfaction
suggestion|名詞|建議|Do you have any suggestions?|你有什麼建議嗎？|səˋdʒɛstʃən|an idea about what someone should do
critical|形容詞|關鍵的；批評的|Sleep is critical for good health.|睡眠對健康非常關鍵。|ˋkrɪtɪkəl|very important; saying that something is bad
gather|動詞|聚集、收集|We gather at my parents' house every New Year.|我們每年過年都聚在爸媽家。|ˋgæðɚ|to come together in a group
mostly|副詞|大部分、主要|I mostly eat at home.|我大多在家吃飯。|ˋmostlɪ|in large part; mainly or chiefly
earth|名詞|地球；泥土|The earth moves around the sun.|地球繞著太陽轉。|ɝθ|the planet we live on
pop|名詞|流行音樂；（動詞）突然出現|She listens to pop music.|她聽流行音樂。|pɑp|modern music liked by many people
essential|形容詞|必要的|Water is essential for life.|水是生命不可或缺的。|ɪˋsɛnʃəl|extremely important and necessary
desire|名詞|渴望|He has a strong desire to win.|他很渴望獲勝。|dɪˋzaɪr|a strong feeling of wanting something
promote|動詞|推廣；升職|They want to promote healthy eating.|他們想推廣健康飲食。|prəˋmot|to help something become popular or successful
currently|副詞|目前|I'm currently looking for a job.|我目前正在找工作。|ˋkɝəntlɪ|now; at the present time
employ|動詞|雇用|The factory employs two hundred people.|這家工廠雇用兩百人。|ɪmˋplɔɪ|to pay a person to work for you; to give a job to
path|名詞|小路|Follow this path to the lake.|沿著這條小路走到湖邊。|pæθ|a narrow way for people to walk on
topic|名詞|主題|What is the topic of your talk?|你演講的主題是什麼？|ˋtɑpɪk|a matter people talk or write about
beach|名詞|海灘|Let's go to the beach this weekend.|這週末去海邊吧。|bitʃ|an area of sand next to the sea
attract|動詞|吸引|The market attracts many tourists.|這個市場吸引很多觀光客。|əˋtrækt|to make someone notice and become interested in
engage|動詞|參與；吸引（注意）|Good teachers engage their students.|好老師能吸引學生投入。|ɪnˋgedʒ|to get and keep someone's interest
powerful|形容詞|強大的|This is a powerful computer.|這是台效能強大的電腦。|ˋpaʊɚfəl|very strong
flower|名詞|花|He gave me flowers on my birthday.|他在我生日時送我花。|ˋflaʊɚ|the colorful part of a plant
crisis|名詞|危機|The country is in an economic crisis.|這個國家正處於經濟危機。|ˋkraɪsɪs|a time of great danger or difficulty
settle|動詞|定居；解決|They settled in a small town.|他們在一個小鎮定居。|ˋsɛtəl|to make your home in a place
boat|名詞|小船|We went to the island by boat.|我們搭船去島上。|bot|a small vehicle for traveling on water
aid|名詞|援助|They sent food aid after the storm.|暴風雨過後，他們送來了糧食援助。|ed|help, such as money or food
fan|名詞|粉絲；電風扇|I'm a big fan of yours.|我是你的忠實粉絲。|fæn|someone who likes a person or team very much
kitchen|名詞|廚房|Mom is in the kitchen.|媽媽在廚房。|ˋkɪtʃən|a place where food is cooked
twice|副詞|兩次|I brush my teeth twice a day.|我一天刷兩次牙。|twaɪs|two times
fresh|形容詞|新鮮的|These vegetables are very fresh.|這些蔬菜很新鮮。|frɛʃ|newly made or gathered
delay|名詞|延誤；（動詞）延誤|There is a delay of one hour.|延誤了一小時。|dɪˋle|a time when something is late
safety|名詞|安全|Safety is our first concern.|安全是我們的首要考量。|ˋseftɪ|the state of being free from harm or danger
engineer|名詞|工程師|My cousin is an engineer.|我表哥是工程師。|ˏɛndʒəˋnɪr|a person who designs machines, roads, or buildings
quiet|形容詞|安靜的|Please be quiet in the library.|在圖書館請保持安靜。|ˋkwaɪət|not loud; making very little sound
insurance|名詞|保險|Do you have travel insurance?|你有旅遊保險嗎？|ɪnˋʃʊrəns|money you pay to be covered if something bad happens
nurse|名詞|護理師|The nurse was very gentle.|那位護理師很溫柔。|nɝs|a person trained to care for sick or injured people
divide|動詞|分開、分成|Divide the class into two groups.|把全班分成兩組。|dɪˋvaɪd|to separate something into parts
length|名詞|長度|What is the length of this table?|這張桌子的長度是多少？|lɛŋkθ|measurement of distance or of time
investigation|名詞|調查|The police began an investigation.|警方展開調查。|ɪnˏvɛstəˋgeʃən|a search for facts about something
package|名詞|包裹|A package came for you today.|今天有你的包裹。|ˋpækɪdʒ|a box sent by mail
somewhere|副詞|某個地方|I left my phone somewhere.|我把手機忘在某個地方了。|ˋsʌmˏwɛr|at or to an unknown or unnamed place
expand|動詞|擴大|They plan to expand the store.|他們打算擴大店面。|ɪkˋspænd|to become bigger or larger in size and amount
commit|動詞|承諾投入；犯（罪）|I can't commit to a date yet.|我還不能確定日期。|kəˋmɪt|to promise to do something
obvious|形容詞|明顯的|The answer is obvious.|答案很明顯。|ˋɑbvɪəs|easily understood and clear; plain to see
jump|動詞|跳|The cat jumped onto the table.|貓跳上桌子。|dʒʌmp|to push your body into the air with your legs
weapon|名詞|武器|The police found a weapon in his car.|警方在他的車裡找到武器。|ˋwɛpən|something that is used for fighting
relatively|副詞|相對地|The test was relatively easy.|考試相對簡單。|ˋrɛlətɪvlɪ|compared with other things
host|名詞|主人、主持人；（動詞）主辦|Our host cooked a wonderful dinner.|主人煮了一頓很棒的晚餐。|host|a person who invites guests
winter|名詞|冬天|It snows here in winter.|這裡冬天會下雪。|ˋwɪntɚ|the coldest season of the year
district|名詞|區|This is the oldest district in the city.|這是城裡最古老的區。|ˋdɪstrɪkt|an area of a country, city, or town
broad|形容詞|寬闊的、廣泛的|He has broad shoulders.|他的肩膀很寬。|brɔd|wide
tire|名詞|輪胎；（動詞）使疲倦|I need to change a tire.|我需要換輪胎。|taɪr|the rubber ring around a wheel
spring|名詞|春天|The flowers bloom in spring.|花在春天綻放。|sprɪŋ|the season between winter and summer
spirit|名詞|精神|I love your team spirit.|我喜歡你們的團隊精神。|ˋspɪrɪt|a feeling or attitude shared by a group
lunch|名詞|午餐|Do you want to have lunch together?|要一起吃午餐嗎？|lʌntʃ|a light meal eaten in the middle of the day
actual|形容詞|實際的|The actual cost was much higher.|實際費用高出許多。|ˋæktʃuəl|real or existing in fact, not imagined; real
pool|名詞|游泳池|Does the hotel have a pool?|飯店有游泳池嗎？|pul|a hole filled with water for swimming
battle|名詞|戰役、奮鬥|She won her battle with cancer.|她戰勝了癌症。|ˋbætəl|a long fight against something
tradition|名詞|傳統|It's a family tradition.|這是我們家的傳統。|trəˋdɪʃən|something a group has done for a long time
cash|名詞|現金|Do you take cash?|你們收現金嗎？|kæʃ|physical money (not credit card or digital)
hardly|副詞|幾乎不|I can hardly hear you.|我幾乎聽不到你說話。|ˋhɑrdlɪ|almost not
award|名詞|獎|She won an award for her book.|她的書得了獎。|əˋwɔrd|a prize for doing something well
coach|名詞|教練|Our coach is very strict.|我們的教練很嚴格。|kotʃ|a person who trains a sports team
experiment|名詞|實驗|We did an experiment in science class.|我們在自然課做了實驗。|ɪkˋspɛrəmənt|a test done to learn something
consideration|名詞|考慮、體貼|Thank you for your consideration.|謝謝您的考慮。|kənˏsɪdəˋreʃən|careful thought; thinking about others
strange|形容詞|奇怪的|I heard a strange noise.|我聽到奇怪的聲音。|strendʒ|unusual or odd; surprising because unexpected
code|名詞|密碼、代碼；程式碼|What is the door code?|門的密碼是什麼？|kod|a set of letters or numbers used as a password
possibly|副詞|可能|I may possibly be late.|我可能會晚到。|ˋpɑsəblɪ|may be true or likely, but is uncertain
threat|名詞|威脅|Plastic is a threat to sea animals.|塑膠對海洋動物是一大威脅。|θrɛt|something that may cause harm
accident|名詞|意外、事故|I saw a car accident this morning.|我今天早上看到一場車禍。|ˋæksədənt|a sudden unplanned event causing damage, injury, etc
impossible|形容詞|不可能的|Nothing is impossible.|沒有什麼是不可能的。|ɪmˋpɑsəbəl|not able to happen or be done
revenue|名詞|營收|The company's revenue grew last year.|公司去年營收成長。|ˋrɛvəˏnu|money that is made by or paid to a business
enable|動詞|使能夠|This app enables you to learn anywhere.|這個應用程式讓你在哪裡都能學習。|ɪnˋebəl|to make it possible to do something
afraid|形容詞|害怕的|I'm afraid of spiders.|我怕蜘蛛。|əˋfred|worried that something bad will happen; scared
active|形容詞|活躍的、好動的|My grandfather is still very active.|我爺爺還是很有活力。|ˋæktɪv|moving around a lot or doing many things
conclude|動詞|下結論；結束|We can conclude that the plan works.|我們可以下結論，這個計畫可行。|kənˋklud|to decide something after thinking
religious|形容詞|宗教的、虔誠的|My grandmother is very religious.|我奶奶很虔誠。|rɪˋlɪdʒəs|concerning religion or faith
cancer|名詞|癌症|Smoking can cause cancer.|抽菸可能導致癌症。|ˋkænsɚ|a disease in which cells grow out of control
convince|動詞|說服|I convinced him to stay.|我說服他留下來。|kənˋvɪns|to persuade someone, or make them feel sure
vary|動詞|不同、變化|Prices vary from store to store.|每家店的價格不同。|ˋvɛrɪ|to be different from each other
environmental|形容詞|環境的|We discussed environmental problems.|我們討論了環境問題。|ɪnˏvaɪrənˋmɛntəl|of the natural world in which plants and animals live
sun|名詞|太陽|Don't stay in the sun too long.|不要曬太陽太久。|sʌn|the star that gives us light and heat
healthy|形容詞|健康的|I try to eat healthy food.|我盡量吃健康的食物。|ˋhɛlθɪ|good for your body; not ill
blow|動詞|吹|Blow out the candles!|吹蠟燭吧！|blo|to move something using air
volume|名詞|音量；體積|Can you turn down the volume?|可以把音量調小嗎？|ˋvɑljum|how loud a sound is
location|名詞|地點|The location of the hotel is perfect.|飯店的地點非常好。|loˋkeʃən|the place where something is
invest|動詞|投資|He invests in the stock market.|他投資股市。|ɪnˋvɛst|to use money in order to make more money
proceed|動詞|繼續進行、前往|Please proceed to gate ten.|請前往十號登機門。|prəˋsid|to go forward; to continue
wash|動詞|洗|I wash my car once a month.|我每個月洗一次車。|wɑʃ|to clean someone or something with soap and water
actor|名詞|演員|Who is your favorite actor?|你最喜歡的演員是誰？|ˋæktɚ|a person who acts in the theater, movies, or tv
glad|形容詞|高興的|I'm glad you like it.|很高興你喜歡。|glæd|happy that something happened; pleased
tape|名詞|膠帶|I need some tape to close the box.|我需要膠帶把箱子封起來。|tep|a sticky strip used to join things
whereas|連接詞|然而、而|I like tea, whereas my wife likes coffee.|我喜歡茶，而我太太喜歡咖啡。|wɛrˋæz|used to compare two different facts
opposite|形容詞|相反的；對面的|He went in the opposite direction.|他往相反的方向走。|ˋɑpəzɪt|as different as possible; facing
stone|名詞|石頭|The house is made of stone.|這間房子是用石頭蓋的。|ston|a hard, solid piece of rock
sum|名詞|總和、金額|He paid a large sum of money.|他付了一大筆錢。|sʌm|the amount when all is added together; total
murder|名詞|謀殺|The book is about a murder.|這本書是關於一起謀殺案。|ˋmɝdɚ|a crime of deliberately killing a person
monitor|動詞|監測；（名詞）螢幕|The doctor will monitor your heart.|醫生會監測你的心臟。|ˋmɑnətɚ|to watch something over a period of time
soldier|名詞|士兵|My uncle was a soldier.|我叔叔當過軍人。|ˋsoldʒɚ|a person who is in the military
finance|名詞|財務、金融|She has a job in finance.|她從事金融工作。|ˋfaɪnæns|the management of money
hate|動詞|討厭|I hate getting up early.|我討厭早起。|het|to have a very strong feeling of dislike for
egg|名詞|蛋|I had an egg for breakfast.|我早餐吃了一顆蛋。|ɛg|a round thing laid by a bird, used as food
concert|名詞|演唱會、音樂會|We went to a concert last night.|我們昨晚去聽了演唱會。|ˋkɑnsɚt|a public music show
shock|名詞|震驚|The news was a shock to us all.|這個消息讓我們都很震驚。|ʃɑk|a sudden bad feeling caused by something unexpected
comfortable|形容詞|舒服的|This sofa is very comfortable.|這張沙發很舒服。|ˋkʌmfɚtəbəl|making you feel relaxed; soft
usual|形容詞|平常的|Let's meet at the usual time.|我們在平常的時間見面吧。|ˋjuʒuəl|happening most of the time; normal
carefully|副詞|小心地、仔細地|Please drive carefully.|請小心開車。|ˋkɛrfəlɪ|in a manner that involves focus and care
pack|動詞|打包；（名詞）一包|I need to pack my bags tonight.|我今晚需要打包行李。|pæk|to put things in a suitcase to go on a trip
recall|動詞|回想起|I can't recall his name.|我想不起他的名字。|rɪˋkɔl|to remember events or details of the past
wine|名詞|葡萄酒|Would you like red or white wine?|你要紅酒還是白酒？|waɪn|an alcoholic drink made from the juice of grapes
camera|名詞|相機|I forgot to bring my camera.|我忘了帶相機。|ˋkæmərə|object that takes pictures digitally, or on film
swim|動詞|游泳|My son is learning to swim.|我兒子正在學游泳。|swɪm|to move through water by moving parts of the body
manufacture|動詞|製造|They manufacture car parts.|他們製造汽車零件。|ˏmænjəˋfæktʃɚ|to produce large numbers of products in a factory
theater|名詞|劇院、電影院|The theater is next to the bank.|電影院在銀行旁邊。|ˋθiətɚ|a place where plays or movies are shown
cycle|名詞|循環；（動詞）騎腳踏車|We studied the water cycle at school.|我們在學校學過水循環。|ˋsaɪkəl|a set of events that repeats in the same order
coffee|名詞|咖啡|I can't start my day without coffee.|沒有咖啡，我無法開始一天。|ˋkɔfɪ|a brown drink made from roasted beans
totally|副詞|完全地|I totally agree with you.|我完全同意你。|ˋtotəlɪ|in a complete way; completely; absolutely
museum|名詞|博物館|The museum is closed on Mondays.|博物館星期一休館。|mjuˋzɪəm|a building to display art, science, or history objects
visitor|名詞|訪客|We had a visitor this morning.|今天早上有訪客。|ˋvɪzɪtɚ|a person who comes to see someone or a place
freedom|名詞|自由|I enjoy the freedom of living alone.|我享受獨居的自由。|ˋfridəm|the state of being free, not being controlled
construction|名詞|施工、建造|The road is under construction.|這條路正在施工。|kənˋstrʌkʃən|the act of building something; thing that is built
dear|形容詞|親愛的|She is a dear friend of mine.|她是我很親愛的朋友。|dɪr|loved or valued very much
objective|名詞|目標；（形容詞）客觀的|Our main objective is to save money.|我們的主要目標是省錢。|əbˋdʒɛktɪv|something you want to do; a goal
moreover|副詞|而且、此外|The room is small. Moreover, it is noisy.|房間很小，而且很吵。|mɔrˋovɚ|also; in addition
onto|介系詞|到…上面|The cat jumped onto my lap.|貓跳到我的腿上。|ˋɑntu|to a position on
historical|形容詞|歷史的|I enjoy historical novels.|我喜歡歷史小說。|hɪˋstɔrɪkəl|of or related to events or people in the past
oppose|動詞|反對|Many people oppose the new tax.|很多人反對新的稅。|əˋpoz|to disagree with something and try to stop it
branch|名詞|分店；樹枝|The bank has a branch near my office.|這家銀行在我公司附近有分行。|bræntʃ|one office or shop of a larger company
vehicle|名詞|車輛|Please move your vehicle.|請移動您的車輛。|ˋviɪkəl|a machine that carries people or things
scientist|名詞|科學家|She wants to be a scientist.|她想成為科學家。|ˋsaɪəntɪst|a person who works in science
route|名詞|路線|What is the fastest route to the airport?|去機場最快的路線是哪一條？|rut|a way to get from one place to another place
bind|動詞|綁；約束|Bind the papers together with string.|用繩子把這些紙綁在一起。|baɪnd|to tie things together
belong|動詞|屬於|Does this umbrella belong to you?|這把傘是你的嗎？|bɪˋlɔŋ|to be owned by someone; to be part of
taste|動詞|嚐起來；（名詞）味道|This soup tastes great.|這湯嚐起來很棒。|test|to have a certain flavor
tonight|副詞|今晚|What are we having tonight?|我們今晚吃什麼？|təˋnaɪt|on the evening of today
fashion|名詞|時尚|She is interested in fashion.|她對時尚有興趣。|ˋfæʃən|style of dress or activity popular at some time
danger|名詞|危險|His life is in danger.|他有生命危險。|ˋdendʒɚ|possibility of getting hurt, damaged, or killed
bomb|名詞|炸彈|They found an old bomb under the road.|他們在路底下發現一枚舊炸彈。|bɑm|a weapon that explodes
army|名詞|軍隊|He spent two years in the army.|他在軍中待了兩年。|ˋɑrmɪ|a large group of soldiers organized to fight in wars
dangerous|形容詞|危險的|It's dangerous to swim here.|在這裡游泳很危險。|ˋdendʒərəs|involving the chance of hurt or damage; risky
decrease|動詞|減少|We need to decrease our spending.|我們需要減少開支。|dɪˋkris|to reduce the size, amount, or number of something
hurt|動詞|受傷、疼痛|My feet hurt.|我的腳好痛。|hɝt|to feel pain; to cause pain
council|名詞|議會、委員會|The city council approved the plan.|市議會通過了這項計畫。|ˋkaʊnsəl|a group chosen to make decisions about something
editor|名詞|編輯|The editor changed the title.|編輯改了標題。|ˋɛdətɚ|a person who corrects or changes a text
normally|副詞|通常、正常地|I normally leave home at eight.|我通常八點出門。|ˋnɔrməlɪ|in the manner that is usual or ordinary
sight|名詞|景象；視力|The sunset was a beautiful sight.|夕陽的景象很美。|saɪt|something that you see
generate|動詞|產生|The new store will generate more jobs.|這家新店會帶來更多工作機會。|ˋdʒɛnəˏret|to make or produce something
gift|名詞|禮物；天賦|Thank you for the lovely gift.|謝謝你這麼棒的禮物。|gɪft|something given to another person; a present
delivery|名詞|遞送|Delivery is free this week.|這週免運費。|dɪˋlɪvərɪ|the act of taking something to a person or place
deny|動詞|否認|Did he deny taking the money?|他否認拿了錢嗎？|dɪˋnaɪ|to say that something is not true
guest|名詞|客人|We have a guest staying with us.|我們有客人來住。|gɛst|a person invited to visit or stay in someone's home
anybody|代名詞|任何人|Is anybody home?|有人在家嗎？|ˋɛnɪˏbɑdɪ|any person; anyone
bedroom|名詞|臥室|The apartment has one bedroom.|這間公寓有一間臥室。|ˋbɛdˏrum|a room for sleeping usually with a bed
quote|動詞|引用；報價；（名詞）引文|Can I quote you on that?|我可以引用你那句話嗎？|kwot|to repeat someone's exact words
climb|動詞|爬|We will climb the hill tomorrow.|我們明天要爬那座山丘。|klaɪm|to go up something using your hands or feet
basically|副詞|基本上|Basically, I agree with you.|基本上我同意你。|ˋbesɪklɪ|in the most important ways
violence|名詞|暴力|There is too much violence on TV.|電視上有太多暴力。|ˋvaɪələns|the use of force to hurt someone
minister|名詞|部長|The minister answered our questions.|部長回答了我們的問題。|ˋmɪnəstɚ|an official who heads a government department
mainly|副詞|主要地|I mainly use my phone for messages.|我主要用手機傳訊息。|ˋmenlɪ|mostly; usually; being the largest part
mouth|名詞|嘴巴|Don't talk with your mouth full.|嘴裡有東西時不要說話。|maʊθ|a part of the face used for eating and talking
noise|名詞|噪音|Where is that noise coming from?|那個噪音是從哪裡來的？|nɔɪz|a loud or unpleasant sound
manner|名詞|禮貌（manners）；方式|He has good manners.|他很有禮貌。|ˋmænɚ|(manners) polite ways of behaving
gun|名詞|槍|The police officer carried a gun.|那名警察帶著槍。|gʌn|a weapon that shoots bullets
square|名詞|廣場；正方形|Let's meet in the town square.|我們在市鎮廣場見面吧。|skwɛr|an open area in a town with four sides
occasion|名詞|場合、時刻|I wear this only on special occasions.|我只在特別的場合穿這件。|əˋkeʒən|a time when something special happens
familiar|形容詞|熟悉的|Your face looks familiar.|你看起來很面熟。|fəˋmɪljɚ|well-known or easily recognized
ignore|動詞|忽視、不理會|Just ignore him.|別理他就好。|ɪgˋnɔr|to not listen to, look at, or pay attention to
destroy|動詞|摧毀|The fire destroyed the building.|大火燒毀了那棟建築。|dɪˋstrɔɪ|to damage something so badly it cannot be used
affair|名詞|事務；外遇|That is a private affair.|那是私事。|əˋfɛr|an event or matter
civil|形容詞|公民的、民事的|They fought for civil rights.|他們爭取公民權利。|ˋsɪvəl|of or about the people of a country
locate|動詞|找出位置；位於|The hotel is located near the beach.|飯店位於海灘附近。|ˋloket|to be in a place; to find where something is
citizen|名詞|公民|He is a citizen of France.|他是法國公民。|ˋsɪtəzən|a person who belongs to and has rights in a country
temperature|名詞|溫度、體溫|What's the temperature outside?|外面幾度？|ˋtɛmprətʃɚ|how hot or cold something is
gold|名詞|黃金|This ring is made of gold.|這枚戒指是黃金做的。|gold|soft yellow metal that is very valuable
domestic|形容詞|國內的；家庭的|Domestic flights leave from this terminal.|國內班機從這個航廈出發。|dəˋmɛstɪk|within one country; about the home
load|動詞|裝載；載入；（名詞）負擔|Help me load the car.|幫我把東西裝上車。|lod|to put things into a vehicle
belief|名詞|信念|She has strong religious beliefs.|她有堅定的宗教信仰。|bɪˋlif|something you feel sure is true
troop|名詞|部隊、軍隊|The troops will return home next month.|部隊下個月會回國。|trup|a group of soldiers; an organized group
technical|形容詞|技術的|We have a small technical problem.|我們有個小小的技術問題。|ˋtɛknɪkəl|about machines, computers, or science
remind|動詞|提醒|Please remind me to call her.|請提醒我打電話給她。|rɪˋmaɪnd|to make someone remember something
arrangement|名詞|安排|We made other travel arrangements.|我們另外安排了行程。|əˋrendʒmənt|a plan made for something to happen
skin|名詞|皮膚|My skin is sensitive to the sun.|我的皮膚對陽光很敏感。|skɪn|the outer layer of the body
prison|名詞|監獄|He spent five years in prison.|他坐了五年牢。|ˋprɪzən|a place where criminals are kept
switch|動詞|切換、更換；（名詞）開關|Can we switch seats?|我們可以換座位嗎？|swɪtʃ|to change from one thing to another
acquire|動詞|獲得|It takes time to acquire a new skill.|學會新技能需要時間。|əˋkwaɪr|to get or learn something
corporate|形容詞|公司的、企業的|The corporate office is in Taipei.|公司總部在台北。|ˋkɔrpərɪt|concerning (usually large) companies
fairly|副詞|相當地；公平地|The test was fairly easy.|考試相當簡單。|ˋfɛrlɪ|more than a little, but not very
wood|名詞|木頭|The table is made of wood.|這張桌子是木頭做的。|wʊd|the hard material that trees are made of
participate|動詞|參加|Do you want to participate in the game?|你想參加遊戲嗎？|pɑrˋtɪsəˏpet|to take part with others in doing something
tough|形容詞|艱難的；堅韌的|It was a tough decision.|那是個艱難的決定。|tʌf|very difficult to do or deal with
tear|名詞|眼淚；（動詞）撕破|She had tears in her eyes.|她眼裡含著淚。|tɪr|a drop of salty water from the eye
representative|名詞|代表|A representative will call you soon.|會有專員盡快打電話給您。|ˏrɛprəˋzɛntətɪv|a person who acts or speaks for others
capacity|名詞|容量；能力|The hall has a capacity of 500 people.|這個大廳可以容納 500 人。|kəˋpæsətɪ|the amount that something can hold
border|名詞|邊界|We crossed the border by bus.|我們搭巴士越過邊境。|ˋbɔrdɚ|a line separating one country or state from another
shake|動詞|搖動；握（手）|Shake the bottle before you open it.|打開前先搖一搖瓶子。|ʃek|to move something quickly up and down
assessment|名詞|評估|The teacher gave a fair assessment.|老師給了公平的評估。|əˋsɛsmənt|a judgment about how good something is
shoe|名詞|鞋子|I have a hole in my shoe.|我的鞋子破了一個洞。|ʃu|something you wear on your foot
ought|助動詞|應該（ought to）|You ought to rest.|你應該休息。|ɔt|what is expected; should
ad|名詞|廣告|I saw an ad for this job.|我看到這份工作的廣告。|æd|a notice that tells people about a product
fee|名詞|費用|Is there an entrance fee?|需要門票費嗎？|fi|the amount of money paid for a particular service
hall|名詞|大廳、走廊|The bathroom is down the hall.|洗手間在走廊那頭。|hɔl|a long, narrow area that leads to rooms
regulation|名詞|規定、法規|This is a new safety regulation.|這是新的安全規定。|ˏrɛgjəˋleʃən|an official rule that controls how something is done
escape|動詞|逃跑|The bird escaped from its cage.|鳥從籠子裡逃走了。|ɪˋskep|to get away from a place where you are being held
studio|名詞|工作室；攝影棚|She has her own art studio.|她有自己的藝術工作室。|ˋstudɪˏo|a room where an artist works
proper|形容詞|適當的、正確的|You need proper shoes for hiking.|健行需要合適的鞋子。|ˋprɑpɚ|right or suitable
relax|動詞|放鬆|Just relax and enjoy the show.|放輕鬆，好好看表演。|rɪˋlæks|to rest and stop worrying
tourist|名詞|觀光客|The town is full of tourists in summer.|夏天鎮上滿是觀光客。|ˋtʊrɪst|someone who travels to a place for pleasure
component|名詞|零件、組成部分|Trust is a key component of teamwork.|信任是團隊合作的關鍵要素。|kəmˋponənt|one of the parts that make up something
afford|動詞|負擔得起|I can't afford a new car.|我買不起新車。|əˋfɔrd|to have enough money to pay for something
lawyer|名詞|律師|You should talk to a lawyer.|你應該找律師談談。|ˋlɔjɚ|a professional who is paid to help people with the law
suspect|動詞|懷疑；（名詞）嫌疑犯|I suspect he is not telling the truth.|我懷疑他沒說實話。|səˋspɛkt|to think that something bad is true
cup|名詞|杯子|Would you like a cup of coffee?|你想喝杯咖啡嗎？|kʌp|a small round container used to hold liquids for drinking
description|名詞|描述|Can you give me a description of the bag?|你可以描述一下那個包包嗎？|dɪˋskrɪpʃən|words that say what something is like
confidence|名詞|信心|Practice will give you confidence.|練習會給你信心。|ˋkɑnfədəns|a feeling that you can do well at something
industrial|形容詞|工業的|This is an industrial area.|這裡是工業區。|ɪnˋdʌstrɪəl|about factories and making things
complain|動詞|抱怨|He complains about everything.|他什麼都抱怨。|kəmˋplen|to say that you are not happy with something
perspective|名詞|觀點|Try to see it from my perspective.|試著從我的角度看。|pɚˋspɛktɪv|a way of thinking, an attitude toward something
error|名詞|錯誤|There is an error in the bill.|帳單有錯。|ˋɛrɚ|something that is not correct; a mistake
arrest|動詞|逮捕|The police arrested two men.|警方逮捕了兩名男子。|əˋrɛst|(of the police) to catch and hold someone
assess|動詞|評估|We need to assess the damage first.|我們需要先評估損害。|əˋsɛs|to judge something's value or suitability
register|動詞|註冊、登記|You can register online.|你可以在網路上註冊。|ˋrɛdʒɪstɚ|to record your name on an official list; sign up
asset|名詞|資產；有用的人|She is a great asset to the team.|她是團隊的一大資產。|ˋæsɛt|a useful or valuable person or thing
signal|名詞|訊號|There is no phone signal here.|這裡沒有手機訊號。|ˋsɪgnəl|a wave that carries sound or data to a phone
finger|名詞|手指|I cut my finger with a knife.|我被刀子割到手指。|ˋfɪŋgɚ|one of the five long parts of the hand
relevant|形容詞|相關的|Do you have any relevant experience?|你有相關經驗嗎？|ˋrɛləvənt|connected with the subject
explore|動詞|探索|We explored the old town on foot.|我們走路探索老城區。|ɪkˋsplɔr|to travel around a place to learn about it
leadership|名詞|領導力|She has strong leadership skills.|她有很強的領導能力。|ˋlidɚˏʃɪp|the quality of being able to guide or influence others
commitment|名詞|承諾、投入|Having a dog is a big commitment.|養狗是很大的承諾。|kəˋmɪtmənt|a promise that takes your time and effort
wake|動詞|醒來、叫醒|Please wake me up at six.|請六點叫醒我。|wek|to stop sleeping; to make someone stop sleeping
necessarily|副詞|必然地|Expensive does not necessarily mean good.|貴不一定就是好。|ˏnɛsəˋsɛrəlɪ|in a way that must be true
bright|形容詞|明亮的；聰明的|The room is bright and clean.|房間明亮又乾淨。|braɪt|producing a lot of light
frame|名詞|框架|I bought a frame for this photo.|我為這張照片買了相框。|frem|a border that goes around a picture
slowly|副詞|慢慢地|Could you speak more slowly?|你可以說慢一點嗎？|ˋslolɪ|done in a way that takes a long time
bond|名詞|情感連結；債券|There is a strong bond between them.|他們之間有很深的情感。|bɑnd|a strong feeling that joins people
hire|動詞|雇用；租用|We need to hire more staff.|我們需要雇用更多員工。|haɪr|to employ a person to do a particular job
hole|名詞|洞|There is a hole in my sock.|我的襪子上有個洞。|hol|an opening into or through something
tie|動詞|綁；（名詞）領帶|Can you tie your shoes?|你會綁鞋帶嗎？|taɪ|to join two ends of a string or rope
internal|形容詞|內部的|This is an internal matter.|這是內部的事。|ɪnˋtɝnəl|within or inside
chain|名詞|鏈子；連鎖店|My bike chain is broken.|我的腳踏車鏈條斷了。|tʃen|a line of metal rings joined together
literature|名詞|文學|I studied English literature.|我讀的是英國文學。|ˋlɪtərətʃɚ|novels, plays, and poems
victim|名詞|受害者|The victim is recovering in the hospital.|受害者正在醫院休養。|ˋvɪktɪm|a person hurt by a crime or accident
threaten|動詞|威脅|Don't threaten me.|不要威脅我。|ˋθrɛtən|to say you will harm or hurt someone
division|名詞|部門；劃分；除法|He runs the sales division.|他負責業務部門。|dɪˋvɪʒən|one part of a large company
secure|形容詞|安全的、穩固的|Is this website secure?|這個網站安全嗎？|sɪˋkjʊr|safe from danger or harm
amaze|動詞|使驚訝|Your memory always amazes me.|你的記憶力總是讓我驚訝。|əˋmez|to surprise someone very much
device|名詞|裝置|You can use this device anywhere.|這個裝置在哪裡都能用。|dɪˋvaɪs|a machine or tool for a special use
birth|名詞|出生|What is your date of birth?|你的出生日期是什麼？|bɝθ|the time when a baby is born
forest|名詞|森林|We walked through the forest.|我們走過森林。|ˋfɔrɪst|a large area with many trees
label|名詞|標籤|Read the label before you wash it.|洗之前先看標籤。|ˋlebəl|a piece of paper or cloth that gives information
root|名詞|根；根源|This plant has deep roots.|這種植物的根很深。|rut|a part of a plant that grows underground
factory|名詞|工廠|He works at a car factory.|他在汽車工廠工作。|ˋfæktərɪ|a building where things are made
expense|名詞|開支|Rent is my biggest expense.|房租是我最大的開銷。|ɪkˋspɛns|money you spend on something
channel|名詞|頻道；管道|What channel is the game on?|比賽在哪一台播？|ˋtʃænəl|a TV station and its programs
investigate|動詞|調查|The police will investigate the accident.|警方會調查這起事故。|ɪnˋvɛstəˏget|to try to find out the facts
recommendation|名詞|推薦|Do you have any recommendations?|你有什麼推薦的嗎？|ˏrɛkəmənˋdeʃən|advice about what is good to choose
rank|動詞|排名；（名詞）等級|This school ranks first in the city.|這所學校在全市排名第一。|ræŋk|to have a certain position in a list
typical|形容詞|典型的|This is a typical Taiwanese breakfast.|這是典型的台灣早餐。|ˋtɪpɪkəl|normal; usual; expected
west|名詞|西方|The sun sets in the west.|太陽從西邊落下。|wɛst|the direction where the sun sets; opposite of east
friendly|形容詞|友善的|The people here are very friendly.|這裡的人很友善。|ˋfrɛndlɪ|acting like a friend; kind and helpful
resident|名詞|居民|Only residents can park here.|只有居民可以在這裡停車。|ˋrɛzɪdənt|someone who lives in a particular place
provision|名詞|供應；條款|The provision of clean water is important.|提供乾淨的水很重要。|prəˋvɪʒən|the act of giving what is needed
concentrate|動詞|專心|I can't concentrate with the TV on.|開著電視我沒辦法專心。|ˋkɑnsənˏtret|to give all your attention to a task; focus
plenty|代名詞|充足、很多（plenty of）|We have plenty of time.|我們有很多時間。|ˋplɛntɪ|as much as you need or more
export|動詞|出口|The country exports a lot of fruit.|這個國家出口很多水果。|ɪkˋspɔrt|to send goods to be sold in another country
entirely|副詞|完全地|It was entirely my fault.|這完全是我的錯。|ɪnˋtaɪrlɪ|fully or completely
strongly|副詞|強烈地|I strongly disagree with you.|我強烈反對你的看法。|ˋstrɔŋlɪ|in a strong manner; in a very serious way
bridge|名詞|橋|We walked across the bridge.|我們走過那座橋。|brɪdʒ|a structure built to cross a river or road
consist|動詞|由…組成（consist of）|The team consists of ten people.|這個團隊由十個人組成。|kənˋsɪst|to be made of
graduate|動詞|畢業；（名詞）畢業生|When did you graduate?|你什麼時候畢業的？|ˋgrædʒuˏet|to finish your studies at a school
brand|名詞|品牌|Which brand do you prefer?|你比較喜歡哪個品牌？|brænd|a name given to a product or service
moral|形容詞|道德的|It is a moral question.|這是道德問題。|ˋmɔrəl|relating to people's belief about right or wrong behavior
insist|動詞|堅持|I insist on paying for dinner.|我堅持要付晚餐錢。|ɪnˋsɪst|to say firmly that something must happen
combination|名詞|組合|Blue and white is a nice combination.|藍色和白色是很好的搭配。|ˏkɑmbəˋneʃən|the result of mixing things together
abuse|名詞|濫用；虐待|Drug abuse is a serious problem.|藥物濫用是嚴重的問題。|əˋbjus|bad or wrong use of something
ice|名詞|冰|No ice in my drink, please.|我的飲料不要加冰。|aɪs|frozen water
principal|名詞|校長；（形容詞）主要的|The principal knows every student's name.|校長知道每個學生的名字。|ˋprɪnsəpəl|the person in charge of a school
master|名詞|大師、主人；（動詞）精通|He is a master of Chinese cooking.|他是中式料理大師。|ˋmæstɚ|a person who is very good at something
definitely|副詞|一定、肯定|I will definitely come back.|我一定會再來。|ˋdɛfənɪtlɪ|without question; beyond doubt
session|名詞|一節、一段（活動時間）|The training session lasts an hour.|訓練課程一節一小時。|ˋsɛʃən|a period of time for doing a particular activity
grade|名詞|成績；年級|She got a good grade in math.|她數學成績很好。|gred|a letter or number showing how good your work is
nevertheless|副詞|儘管如此|It was raining. Nevertheless, we went out.|當時在下雨，儘管如此，我們還是出門了。|ˏnɛvɚðəˋlɛs|despite what has just been done or said; nonetheless
predict|動詞|預測|Nobody can predict the future.|沒有人能預測未來。|prɪˋdɪkt|to guess or estimate what will or might happen
previously|副詞|先前、以前|She previously worked at a bank.|她以前在銀行上班。|ˋprivɪəslɪ|at an earlier time
protection|名詞|保護|Sunglasses give protection from the sun.|太陽眼鏡能抵擋陽光。|prəˋtɛkʃən|the act of keeping someone safe from harm
largely|副詞|主要、大部分|His success is largely due to hard work.|他的成功主要歸功於努力。|ˋlɑrdʒlɪ|in large part; mainly or chiefly
wed|動詞|結婚|They plan to wed in the spring.|他們打算春天結婚。|wɛd|to marry; to get married
rent|名詞|租金；（動詞）租|My rent went up this year.|我的房租今年漲了。|rɛnt|money you pay to live in or use a place
shot|名詞|打針；射擊|I got a flu shot yesterday.|我昨天打了流感疫苗。|ʃɑt|the act of putting medicine in with a needle
appearance|名詞|外表；出現|He doesn't care about his appearance.|他不在意自己的外表。|əˋpɪrəns|a way that someone or something looks
reasonable|形容詞|合理的|The price is quite reasonable.|價格相當合理。|ˋrizənəbəl|fair and sensible; appropriate
guarantee|動詞|保證；（名詞）保證|I can't guarantee that it will work.|我不能保證這會有用。|ˏgærənˋti|to promise that something will happen
till|介系詞|直到|The shop is open till nine.|這家店開到九點。|tɪl|until
theme|名詞|主題|The theme of the party is the sea.|派對的主題是大海。|θim|the main subject of a story, talk, or event
judgment|名詞|判斷|I trust your judgment.|我相信你的判斷。|ˋdʒʌdʒmənt|an opinion that is made after careful consideration
odd|形容詞|奇怪的；奇數的|That's odd. The door is open.|真奇怪，門是開著的。|ɑd|being strange or different from what is usual or expected
approve|動詞|批准、贊成|My boss has to approve the plan.|這個計畫必須由我主管批准。|əˋpruv|to agree officially to a plan
loan|名詞|貸款|I took out a loan to buy a house.|我貸款買房子。|lon|money that you borrow and must pay back
definition|名詞|定義|What is the definition of this word?|這個字的定義是什麼？|ˏdɛfəˋnɪʃən|the meaning of a word
elect|動詞|選舉、選出|They will elect a new leader.|他們將選出新的領導人。|ɪˋlɛkt|to choose someone for a position by voting
atmosphere|名詞|氣氛；大氣|This restaurant has a nice atmosphere.|這家餐廳氣氛很好。|ˋætməˏsfɪr|the feeling that a place gives you
farmer|名詞|農夫|The farmer sells his own vegetables.|這位農夫賣自己種的菜。|ˋfɑrmɚ|a person who owns or works on a farm
comparison|名詞|比較|In comparison, this one is cheaper.|相較之下，這個比較便宜。|kəmˋpærəsən|the act of looking at how things are alike or different
characteristic|名詞|特徵|Patience is a characteristic of good teachers.|耐心是好老師的特質。|ˏkærɪktəˋrɪstɪk|a quality that is typical of someone
license|名詞|執照|Can I see your driver's license?|可以看一下你的駕照嗎？|ˋlaɪsəns|a paper that shows you are allowed to do something
rely|動詞|依賴（rely on）|You can rely on me.|你可以依靠我。|rɪˋlaɪ|to need or trust someone
narrow|形容詞|狹窄的|The street is too narrow for cars.|這條街太窄，車子過不去。|ˋnæro|not wide
succeed|動詞|成功|I know you will succeed.|我知道你會成功。|səkˋsid|to finally achieve something that you were trying to achieve
identity|名詞|身分|Please show proof of identity.|請出示身分證明。|aɪˋdɛntətɪ|who someone is
desk|名詞|書桌|Your letter is on my desk.|你的信在我的桌上。|dɛsk|a table that you work or study at
permit|動詞|允許；（名詞）許可證|Smoking is not permitted here.|這裡不允許抽菸。|pɚˋmɪt|to allow something
seriously|副詞|認真地、嚴重地|He takes his job very seriously.|他對工作非常認真。|ˋsɪrɪəslɪ|in a serious way; in a way that shows something is important
wild|形容詞|野生的；瘋狂的|We saw wild monkeys in the mountains.|我們在山上看到野生猴子。|waɪld|living in nature; not tame
empty|形容詞|空的|The fridge is empty.|冰箱是空的。|ˋɛmptɪ|containing nothing; with no contents
commission|名詞|佣金；委員會|She earns a commission on every sale.|她每筆銷售都能賺佣金。|kəˋmɪʃən|money a seller gets for each sale
unique|形容詞|獨特的|Everyone's voice is unique.|每個人的聲音都是獨一無二的。|juˋnik|unlike other things; being the only one like it
association|名詞|協會；關聯|He joined the teachers' association.|他加入了教師協會。|əˏsosɪˋeʃən|organization of people with the same interest
instrument|名詞|樂器；儀器|Do you play a musical instrument?|你會演奏樂器嗎？|ˋɪnstrəmənt|an object used for making music
investor|名詞|投資人|The company is looking for investors.|這家公司正在找投資人。|ɪnˋvɛstɚ|a person who puts money into a business to make more
practical|形容詞|實用的、實際的|This is a practical gift.|這是實用的禮物。|ˋpræktɪkəl|useful in real life
tea|名詞|茶|I'd like some hot tea.|我想要一些熱茶。|ti|drink made when you put dried leaves in hot water
lovely|形容詞|美好的、可愛的|What a lovely garden!|多麼漂亮的花園！|ˋlʌvlɪ|attractive or beautiful
soft|形容詞|柔軟的|This pillow is too soft for me.|這個枕頭對我來說太軟了。|sɔft|easy to press, bend or cut; not hard or firm
row|名詞|一排、一列|We sat in the front row.|我們坐在第一排。|ro|a straight line of people or things; one after another
youth|名詞|年輕時期|He played basketball in his youth.|他年輕時打籃球。|juθ|the time when you are young
lock|動詞|鎖上；（名詞）鎖|Did you lock the door?|你有鎖門嗎？|lɑk|to close something with a key
fuel|名詞|燃料；（動詞）加油|The car is running low on fuel.|這台車快沒油了。|ˋfjuəl|material used to produce heat or power when burned
expectation|名詞|期望|The hotel did not meet our expectations.|這間飯店沒有達到我們的期望。|ˏɛkspɛkˋteʃən|a belief or hope that something is going to happen
employment|名詞|就業、工作|She found full-time employment last month.|她上個月找到了全職工作。|ɪmˋplɔɪmənt|the state of having a job
celebrate|動詞|慶祝|How do you want to celebrate your birthday?|你想怎麼慶祝生日？|ˋsɛləˏbret|to do something fun on a special day
sexual|形容詞|與性有關的|The clinic gives advice on sexual health.|這間診所提供性健康方面的建議。|ˋsɛkʃuəl|about sex
shoulder|名詞|肩膀|My shoulder hurts after work.|我下班後肩膀會痛。|ˋʃoldɚ|the part of the body where an arm attaches or joins
breath|名詞|呼吸、一口氣|Take a deep breath and relax.|深呼吸，放輕鬆。|brɛθ|air you take in and out of your body
increasingly|副詞|越來越|It is increasingly hard to find parking here.|這裡越來越難找到停車位。|ɪnˋkrisɪŋlɪ|more and more; in greater degree or amount
import|動詞|進口；（名詞）進口|We import coffee from Brazil.|我們從巴西進口咖啡。|ɪmˋpɔrt|to bring items or goods from one country into another
bottle|名詞|瓶子|I always carry a bottle of water.|我總是帶著一瓶水。|ˋbɑtəl|a container with a narrow neck for liquids
ourselves|代名詞|我們自己|We painted the room ourselves.|我們自己粉刷了房間。|aʊrˋsɛlvz|the same people as the speaker's group
sheet|名詞|一張（紙）、床單|Write your name on this sheet of paper.|把你的名字寫在這張紙上。|ʃit|a flat piece of paper; a cloth that covers a bed
engine|名詞|引擎|The engine makes a strange noise.|引擎發出奇怪的聲音。|ˋɛndʒɪn|a machine that changes energy into motion
cast|名詞|演員陣容|The movie has a great cast.|這部電影的演員陣容很棒。|kæst|all the actors in a movie or play
notion|名詞|想法、觀念|I don't agree with the notion that money is everything.|我不同意「錢就是一切」這種想法。|ˋnoʃən|an idea or opinion about doing something
conservative|形容詞|保守的|My parents are quite conservative about spending.|我爸媽花錢很保守。|kənˋsɝvətɪv|preferring traditional styles and values
journey|名詞|旅程|The journey took about six hours.|這趟路花了大約六小時。|ˋdʒɝnɪ|a trip from one place to another
opposition|名詞|反對|There was strong opposition to the plan.|這個計畫遭到強烈反對。|ˏɑpəˋzɪʃən|strong disagreement with something
relief|名詞|鬆一口氣、緩解|It was a relief to hear your voice.|聽到你的聲音，我鬆了一口氣。|rɪˋlif|the good feeling when something bad stops
debt|名詞|債務|He finally paid off his debt.|他終於還清了債務。|dɛt|money that you owe to someone
honor|名詞|榮幸、榮譽|It is an honor to meet you.|很榮幸認識你。|ˋɑnɚ|something that makes you feel proud and respected
outcome|名詞|結果|We are happy with the outcome of the meeting.|我們對會議的結果很滿意。|ˋaʊtˏkʌm|the way something ends; a result
blame|動詞|責怪；（名詞）責任|Don't blame yourself for the mistake.|不要因為這個錯誤責怪自己。|blem|to say someone caused something bad
explanation|名詞|解釋|Thank you for your clear explanation.|謝謝你清楚的解釋。|ˏɛkspləˋneʃən|details or reasons given to make something clear
arise|動詞|出現、發生|Call me if any problems arise.|如果出現任何問題，打電話給我。|əˋraɪz|to begin, to start to happen
musical|形容詞|音樂的|Can you play any musical instruments?|你會演奏任何樂器嗎？|ˋmjuzɪkəl|about music
recover|動詞|恢復、康復|She needs a week to recover from the flu.|她需要一週才能從流感中康復。|rɪˋkʌvɚ|to get well again after an illness or injury
dad|名詞|爸爸|My dad cooks better than I do.|我爸煮得比我好吃。|dæd|father
stretch|動詞|伸展；（名詞）伸展|I stretch for five minutes every morning.|我每天早上伸展五分鐘。|strɛtʃ|to make your body or arms longer to loosen them
declare|動詞|宣布、申報|Do you have anything to declare?|你有東西要申報嗎？（海關用語）|dɪˋklɛr|to say something in an official or sure way
retire|動詞|退休|My boss plans to retire next year.|我的主管打算明年退休。|rɪˋtaɪr|to stop working because of your age
tiny|形容詞|極小的|They live in a tiny apartment.|他們住在一間很小的公寓。|ˋtaɪnɪ|very, very small
careful|形容詞|小心的|Be careful, the plate is hot.|小心，盤子很燙。|ˋkɛrfəl|thinking about what you do, to avoid mistakes
suitable|形容詞|適合的|This movie is not suitable for children.|這部電影不適合兒童。|ˋsutəbəl|acceptable or right for someone or something
native|形容詞|母語的、本地的；（名詞）本地人|English is not my native language.|英文不是我的母語。|ˋnetɪv|of the place where you were born
fruit|名詞|水果|I eat fruit after lunch.|我午餐後吃水果。|frut|food that grows on a tree or bush
analyze|動詞|分析|We need to analyze the sales numbers.|我們需要分析銷售數字。|ˋænəˏlaɪz|to study carefully to find out the meaning of
witness|名詞|目擊者；（動詞）目擊|The police are looking for a witness.|警方正在尋找目擊者。|ˋwɪtnɪs|a person who sees something happen
mail|名詞|郵件；（動詞）寄|Is there any mail for me today?|今天有我的郵件嗎？|mel|a letter, package, or email
terrible|形容詞|糟糕的|The traffic was terrible this morning.|今天早上的交通很糟。|ˋtɛrəbəl|very bad; horrible
researcher|名詞|研究人員|She works as a researcher at a university.|她在大學擔任研究人員。|rɪˋsɝtʃɚ|a person who studies things to find new facts
ordinary|形容詞|普通的|It was just an ordinary Monday.|那只是一個普通的星期一。|ˋɔrdəˏnɛrɪ|not special, different, or unusual
selection|名詞|選擇、挑選|This store has a wide selection of shoes.|這家店有很多鞋子可以選。|səˋlɛkʃən|a group of things to choose from
anywhere|副詞|任何地方|I can't find my keys anywhere.|我到處都找不到鑰匙。|ˋɛnɪˏwɛr|in, at, or to any place
mental|形容詞|心理的、精神的|Sleep is important for your mental health.|睡眠對心理健康很重要。|ˋmɛntəl|concerning the mind
participant|名詞|參加者|Each participant will get a free book.|每位參加者都會得到一本免費的書。|pɑrˋtɪsəpənt|a person who takes part in something
vision|名詞|視力、願景|Reading in the dark is bad for your vision.|在暗處看書對視力不好。|ˋvɪʒən|the ability to see things with your eyes
personality|名詞|個性|She has a warm personality.|她的個性很溫暖。|ˏpɝsəˋnælətɪ|the way that a person usually acts
specifically|副詞|專門地、明確地|This chair is made specifically for children.|這張椅子是專門為兒童做的。|spɪˋsɪfɪklɪ|in a well-defined or clear manner; in particular
fat|名詞|脂肪；（形容詞）胖的|This milk has no fat.|這種牛奶不含脂肪。|fæt|an oily substance in food or the body
entry|名詞|進入|The sign says "No entry."|標示寫著「禁止進入」。|ˋɛntrɪ|the act of going into some place
fellow|形容詞|同伴的、同類的|I had lunch with my fellow workers.|我和同事一起吃午餐。|ˋfɛlo|in the same group or situation as you
chemical|名詞|化學物質|Keep these chemicals away from children.|把這些化學物質放在兒童拿不到的地方。|ˋkɛmɪkəl|a substance made by or used in chemistry
capture|動詞|捕捉、抓住|This photo captures the moment perfectly.|這張照片完美地捕捉了那一刻。|ˋkæptʃɚ|to catch something; to show it well in a photo
tip|名詞|訣竅、小費|Do you have any tips for learning English?|你有什麼學英文的訣竅嗎？|tɪp|a small piece of useful advice
discount|名詞|折扣|Can I get a discount if I buy two?|如果買兩個，可以打折嗎？|ˋdɪskaʊnt|an amount taken off the usual price
peak|名詞|高峰、山頂|Avoid the subway during peak hours.|尖峰時間不要搭捷運。|pik|the busiest or highest point
chairman|名詞|主席、董事長|The chairman opened the meeting.|主席宣布會議開始。|ˋtʃɛrmən|a person in charge of a meeting
proportion|名詞|比例|A large proportion of our customers are students.|我們的顧客有很大比例是學生。|prəˋpɔrʃən|an amount that is a part of a whole thing
ear|名詞|耳朵|He whispered something in my ear.|他在我耳邊小聲說了一些話。|ɪr|the part of the head that you hear with
disappear|動詞|消失|My phone just disappeared from the desk.|我的手機就這樣從桌上消失了。|ˏdɪsəˋpɪr|to become impossible to see
shout|動詞|大喊；（名詞）喊叫|You don't have to shout, I can hear you.|你不用大喊，我聽得到。|ʃaʊt|to speak very loudly because you want to get their attention
yard|名詞|院子|The kids are playing in the yard.|孩子們在院子裡玩。|jɑrd|an area of land next to a house
constant|形容詞|持續不斷的|The constant noise keeps me awake.|持續不斷的噪音讓我睡不著。|ˋkɑnstənt|happening all the time
significantly|副詞|明顯地、大幅地|Prices have gone up significantly this year.|今年物價大幅上漲。|sɪgˋnɪfɪkəntlɪ|in a way that is important or noticeable
hill|名詞|小山、山坡|Our school is on top of a hill.|我們學校在山坡上。|hɪl|a high area of land, smaller than a mountain
considerable|形容詞|相當多的|The project took a considerable amount of time.|這個專案花了相當多的時間。|kənˋsɪdərəbəl|large in size, amount, or effect
instruction|名詞|指示、說明|Please read the instructions first.|請先閱讀說明。|ɪnˋstrʌkʃən|information about how to do or use something
intelligence|名詞|智力、智慧|Dogs show a lot of intelligence.|狗展現出很高的智力。|ɪnˋtɛlədʒəns|the ability to learn, think about, and understand things
ideal|形容詞|理想的|This is an ideal place for a picnic.|這裡是野餐的理想地點。|aɪˋdil|perfect; most suitable; best possible
folk|名詞|人們（常用 folks）|The folks in this town are friendly.|這個小鎮的人很友善。|fok|(folks) people in general
surely|副詞|一定、想必|Surely you remember her name.|你一定記得她的名字吧。|ˋʃʊrlɪ|with certainty; definitely
guard|名詞|警衛；（動詞）看守|The guard asked to see my card.|警衛要求看我的證件。|gɑrd|a person who protects a place
cat|名詞|貓|The cat is sleeping on my chair.|貓正睡在我的椅子上。|kæt|a small animal with soft fur, often kept as a pet
somewhat|副詞|有點、稍微|I was somewhat surprised by his answer.|他的回答讓我有點驚訝。|ˋsʌmˏwɑt|little, not very
kiss|動詞|親吻；（名詞）吻|She kissed her son good night.|她親了兒子，跟他說晚安。|kɪs|to touch someone with your lips to show love
presentation|名詞|簡報|I have to give a presentation tomorrow.|我明天要做簡報。|ˏprɛzənˋteʃən|a talk that shows or explains something
joint|形容詞|共同的、聯合的|It was a joint decision.|這是共同的決定。|dʒɔɪnt|done by two or more people together
compete|動詞|競爭|Small shops can't compete with big stores.|小商店無法和大賣場競爭。|kəmˋpit|to try to win something such as a race or game
poll|名詞|民意調查|A recent poll shows that most people agree.|最近的民調顯示，大多數人同意。|pol|a set of questions that shows what people think
weak|形容詞|虛弱的、弱的|I still feel weak after being sick.|生病之後，我還是覺得很虛弱。|wik|having little power; not strong; easy to break
faith|名詞|信心、信仰|I have faith in you.|我對你有信心。|feθ|strong trust in someone or something
reduction|名詞|減少|We noticed a reduction in costs.|我們注意到成本減少了。|rɪˋdʌkʃən|the act of making something smaller or less
reserve|動詞|預訂|I'd like to reserve a table for two.|我想預訂兩個人的位子。|rɪˋzɝv|to arrange to have a table, room, or seat later
complaint|名詞|抱怨、投訴|We received a complaint from a customer.|我們收到一位顧客的投訴。|kəmˋplent|a statement that you are not happy with something
bore|動詞|使人厭煩|Long meetings bore me.|冗長的會議讓我很厭煩。|bɔr|to make someone feel tired and not interested
mission|名詞|任務、使命|Their mission is to help homeless people.|他們的使命是幫助無家可歸的人。|ˋmɪʃən|a special task or job that is given to a person or group
somehow|副詞|不知怎麼地、設法|Somehow I lost my ticket.|不知怎麼地，我把票弄丟了。|ˋsʌmˏhaʊ|in a way that is not known or certain
tone|名詞|語氣、音調|I didn't like his tone.|我不喜歡他的語氣。|ton|a sound of a voice that shows emotion or meaning
neighborhood|名詞|鄰近地區、社區|There is a nice park in my neighborhood.|我家附近有一座不錯的公園。|ˋnebɚˏhʊd|the area around your home
passenger|名詞|乘客|All passengers must wear seat belts.|所有乘客都必須繫安全帶。|ˋpæsəndʒɚ|a person traveling in a vehicle
justice|名詞|正義、公平|The family is asking for justice.|這家人要求伸張正義。|ˋdʒʌstɪs|the quality of being fair, equal, or just
phase|名詞|階段|The project is in its final phase.|這個專案在最後階段。|fez|a distinct part or step in a process
thin|形容詞|薄的、瘦的|This jacket is too thin for winter.|這件外套在冬天穿太薄了。|θɪn|not thick; not wide in size
rush|動詞|趕緊、匆忙；（名詞）匆忙|Don't rush, we have plenty of time.|不用趕，我們時間很多。|rʌʃ|to do something very quickly
formal|形容詞|正式的|Do I need to wear formal clothes?|我需要穿正式的服裝嗎？|ˋfɔrməl|suitable for serious, official, or important occasions
religion|名詞|宗教|People of every religion are welcome here.|這裡歡迎各種宗教的人。|rɪˋlɪdʒən|a set of beliefs about a god or gods
employer|名詞|雇主|My employer pays for the training.|我的雇主負擔訓練費用。|ɪmˋplɔɪɚ|a person or firm that pays people to work for them
reject|動詞|拒絕|The bank rejected my application.|銀行拒絕了我的申請。|rɪˋdʒɛkt|to say no to something; to not accept it
latter|名詞|後者|Between tea and coffee, I prefer the latter.|茶和咖啡之間，我比較喜歡後者。|ˋlætɚ|the second of two things mentioned
plate|名詞|盤子|Put the food on a clean plate.|把食物放在乾淨的盤子上。|plet|a flat dish used for eating or serving food
ban|動詞|禁止；（名詞）禁令|The school banned phones in class.|學校禁止上課使用手機。|bæn|to make something illegal or not allowed
steal|動詞|偷|Someone tried to steal my bike.|有人想偷我的腳踏車。|stil|to secretly take something that belongs to another
protest|名詞|抗議；（動詞）抗議|Thousands of people joined the protest.|數千人參加了抗議。|ˋprotɛst|an event where people show they are against something
index|名詞|索引、指數|Look for the topic in the index.|在索引裡找這個主題。|ˋɪndɛks|a list at the back of a book, in ABC order
sad|形容詞|難過的|The ending of the movie made me sad.|電影的結局讓我很難過。|sæd|feeling unhappy
frequently|副詞|經常|He frequently works late.|他經常工作到很晚。|ˋfrikwəntlɪ|often; regularly
circle|名詞|圓圈|The children sat in a circle.|孩子們圍成一圈坐著。|ˋsɝkəl|a perfectly round shape
helpful|形容詞|有幫助的|Your advice was really helpful.|你的建議真的很有幫助。|ˋhɛlpfəl|doing things that help someone
command|名詞|命令、指令|The dog understands simple commands.|這隻狗聽得懂簡單的指令。|kəˋmænd|an order to do something
attractive|形容詞|吸引人的|The price looks attractive.|這個價格看起來很吸引人。|əˋtræktɪv|nice to look at; making you interested
sick|形容詞|生病的|I stayed home because I was sick.|我因為生病待在家。|sɪk|having a physical or mental illness; not feeling well
impression|名詞|印象|She made a good first impression.|她給人很好的第一印象。|ɪmˋprɛʃən|an effect or feeling resulting from an experience
unable|形容詞|無法的|I am unable to attend the meeting.|我無法出席會議。|ʌnˋebəl|not being able to do something
joke|名詞|笑話、玩笑；（動詞）開玩笑|He told a joke, but nobody laughed.|他講了一個笑話，但沒有人笑。|dʒok|a short, funny story
sky|名詞|天空|There are no clouds in the sky.|天空中沒有雲。|skaɪ|the place where we see clouds above us
column|名詞|欄、專欄、柱子|Add the numbers in the first column.|把第一欄的數字加起來。|ˋkɑləm|a line of numbers or words going down a page
electronic|形容詞|電子的|Please turn off all electronic devices.|請關閉所有電子設備。|ɪlɛkˋtrɑnɪk|operating by use of electricity; digital
impose|動詞|強加、實施|The city imposed a new tax on hotels.|市政府對飯店實施新的稅。|ɪmˋpoz|to make people accept a rule or tax
criminal|名詞|罪犯|The police caught the criminal.|警方抓到了罪犯。|ˋkrɪmənəl|a person who has done a crime
besides|副詞|而且、此外|I'm tired. Besides, it's raining.|我累了，而且正在下雨。|bɪˋsaɪdz|also; in addition
properly|副詞|適當地、正確地|The door doesn't close properly.|這扇門關不好。|ˋprɑpɚlɪ|in the correct way
ancient|形容詞|古老的|We visited an ancient temple.|我們參觀了一座古老的寺廟。|ˋenʃənt|very old
coast|名詞|海岸|We drove along the coast.|我們沿著海岸開車。|kost|land near the sea or ocean
ill|形容詞|生病的|He has been ill for a week.|他已經病了一個星期。|ɪl|not well; sick
kick|動詞|踢；（名詞）踢|Don't kick the back of my seat.|不要踢我的椅背。|kɪk|to hit someone or something using your foot
closely|副詞|仔細地、密切地|Look closely at this picture.|仔細看這張圖。|ˋkloslɪ|in a careful way
multiple|形容詞|多個的|I have called him multiple times.|我打了很多次電話給他。|ˋmʌltəpəl|many things or people
yield|動詞|產生、帶來|The study yielded surprising results.|這項研究產生了令人意外的結果。|jild|to produce a result
via|介系詞|經由、透過|Please send me the file via email.|請用電子郵件把檔案寄給我。|ˋvaɪə|by going through, by way of
legislation|名詞|法規、立法|New legislation protects renters.|新的法規保障租屋的人。|ˏlɛdʒəˋsleʃən|a law or set of laws
county|名詞|縣、郡|He grew up in a small county.|他在一個小縣長大。|ˋkaʊntɪ|an area of a country with its own local government
unlike|介系詞|不像、和…不同|Unlike my sister, I love spicy food.|我和姊姊不同，很愛吃辣。|ʌnˋlaɪk|appearing or being different
mobile|形容詞|行動的、可移動的|What is your mobile number?|你的手機號碼是多少？|ˋmobəl|able to move from one place to another
assistant|名詞|助理|Her assistant will answer your questions.|她的助理會回答你的問題。|əˋsɪstənt|a person who helps another, usually as a job
implement|動詞|實施、執行|We will implement the new system in May.|我們會在五月實施新系統。|ˋɪmpləˏmɛnt|to start using a plan or system
chart|名詞|圖表|This chart shows our monthly sales.|這張圖表顯示我們每個月的銷售額。|tʃɑrt|a drawing showing information in a clear way
attach|動詞|附上、貼上|I forgot to attach the file.|我忘了附上檔案。|əˋtætʃ|to join one thing to another
hell|名詞|地獄、極糟的經歷|The last week at work was hell.|上星期的工作簡直是地獄。|hɛl|a very bad experience or place
everywhere|副詞|到處|I looked everywhere for my glasses.|我到處找我的眼鏡。|ˋɛvrɪˏwɛr|every place
advise|動詞|建議|The doctor advised me to rest.|醫生建議我休息。|ədˋvaɪz|to suggest what should be done
household|名詞|家庭、一戶|Every household has a trash bin.|每戶人家都有一個垃圾桶。|ˋhaʊsˏhold|the people who live together in one house
acknowledge|動詞|承認|He acknowledged that he was wrong.|他承認自己錯了。|əkˋnɑlɪdʒ|to accept that something is true
reward|名詞|獎勵、報酬；（動詞）獎勵|I bought myself a cake as a reward.|我買了一個蛋糕獎勵自己。|rɪˋwɔrd|something you get for doing something good
east|名詞|東方、東邊|The sun rises in the east.|太陽從東邊升起。|ist|the direction where the sun rises
hat|名詞|帽子|Wear a hat, it's sunny outside.|戴頂帽子吧，外面太陽很大。|hæt|something you wear on your head
academic|形容詞|學術的、學業的|The academic year starts in September.|學年從九月開始。|ˏækəˋdɛmɪk|about schools, studying, and education
voter|名詞|選民|Many young voters support her.|許多年輕選民支持她。|ˋvotɚ|a person who can vote in an election
meanwhile|副詞|同時、在這段時間|I'll cook. Meanwhile, you can set the table.|我來煮飯，這段時間你可以擺碗筷。|ˋminˏwaɪl|at or during the same time; in the meantime
furthermore|副詞|此外、而且|The room is small. Furthermore, it is expensive.|房間很小，而且很貴。|ˋfɝðɚˏmɔr|in addition to what has been said
accuse|動詞|指控|She accused him of lying.|她指控他說謊。|əˋkjuz|to say that someone has done something bad or wrong
scientific|形容詞|科學的|There is no scientific proof of this.|這件事沒有科學證據。|ˏsaɪənˋtɪfɪk|related to science
wage|名詞|工資|The minimum wage will go up next year.|最低工資明年會調漲。|wedʒ|money paid to workers for the hours they worked
absence|名詞|缺席、不在|Nobody noticed my absence.|沒有人注意到我不在。|ˋæbsəns|a time when you are not in a place where you should be
construct|動詞|建造|They plan to construct a new bridge.|他們計畫建造一座新的橋。|kənˋstrʌkt|to build something
remark|名詞|評論、言論|His remark made everyone uncomfortable.|他的話讓大家都不自在。|rɪˋmɑrk|something that you say; a comment
medicine|名詞|藥；醫學|Take this medicine after meals.|這個藥飯後吃。|ˋmɛdəsən|something you take to treat an illness
professor|名詞|教授|My professor is very kind.|我的教授人很好。|prəˋfɛsɚ|a teacher of high rank in a university or college
rare|形容詞|罕見的|It is rare to see snow here.|這裡很少看到雪。|rɛr|not common or usual
intention|名詞|意圖、打算|I have no intention of leaving.|我沒有打算離開。|ɪnˋtɛnʃən|a plan, aim, or purpose
dozen|名詞|一打（十二個）|I bought a dozen eggs.|我買了一打雞蛋。|ˋdʌzən|a group of twelve
settlement|名詞|和解；聚落|They reached a settlement out of court.|他們在庭外達成和解。|ˋsɛtəlmənt|an official agreement that ends a fight
gap|名詞|間隙、差距|There is a gap between the two desks.|兩張桌子中間有個空隙。|gæp|a space between two things
widely|副詞|廣泛地|English is widely spoken here.|這裡很多人說英文。|ˋwaɪdlɪ|by or among a large number of people
minimum|名詞|最低限度；（形容詞）最低的|You need a minimum of three people.|你至少需要三個人。|ˋmɪnəməm|lowest number or amount that is possible
northern|形容詞|北方的|They live in northern Italy.|他們住在義大利北部。|ˋnɔrðɚn|in or toward the north
estate|名詞|地產；（real estate）房地產|He works in real estate.|他從事房地產工作。|ɪˋstet|land and buildings that a person owns
equally|副詞|同樣地、平均地|Both answers are equally good.|兩個答案一樣好。|ˋikwəlɪ|in an equal, similar, or identical way
expose|動詞|暴露、使接觸|Don't expose your skin to strong sun.|不要讓皮膚曝曬在強烈陽光下。|ɪkˋspoz|to leave something without protection
alive|形容詞|活著的|Is the fish still alive?|那條魚還活著嗎？|əˋlaɪv|living; not dead
shut|動詞|關上|Please shut the door.|請關門。|ʃʌt|to close something
victory|名詞|勝利|It was an easy victory for our team.|我們隊贏得很輕鬆。|ˋvɪktərɪ|a win in a war, game, or competition
resolve|動詞|解決|We need to resolve this issue today.|我們今天需要解決這個問題。|rɪˋzɑlv|to find an answer or way to handle a problem
critic|名詞|評論家|The critics loved the film.|影評人很喜歡這部電影。|ˋkrɪtɪk|a person whose job is to judge films, books, or art
variable|形容詞|多變的；（名詞）變數|The weather here is very variable.|這裡的天氣很多變。|ˋvɛrɪəbəl|changing often
enormous|形容詞|巨大的|They live in an enormous house.|他們住在一間巨大的房子。|ɪˋnɔrməs|huge; very big; very large
sweet|形容詞|甜的；貼心的|This cake is too sweet for me.|這個蛋糕對我來說太甜了。|swit|tasting like sugar; containing sugar
permanent|形容詞|永久的|I'm looking for a permanent job.|我在找長期的工作。|ˋpɝmənənt|lasting forever; not temporary or changing
emotion|名詞|情緒|He rarely shows his emotions.|他很少表露情緒。|ɪˋmoʃən|a feeling such as sadness, anger, or love
pursue|動詞|追求|She wants to pursue a music career.|她想追求音樂事業。|pɚˋsu|to try to get or do something over time
tall|形容詞|高的|How tall are you?|你多高？|tɔl|greater in height than average
urge|動詞|力勸|I urge you to see a doctor.|我勸你去看醫生。|ɝdʒ|to strongly persuade someone to do something
enemy|名詞|敵人|He was once my enemy.|他曾經是我的敵人。|ˋɛnəmɪ|someone who hates or fights another
appoint|動詞|任命|They will appoint a new manager soon.|他們很快會任命新經理。|əˋpɔɪnt|to officially choose a person for a job, position
milk|名詞|牛奶|Do you take milk in your coffee?|你的咖啡要加牛奶嗎？|mɪlk|the white liquid that comes from cows
talent|名詞|才能|She has a talent for music.|她有音樂天分。|ˋtælənt|the natural ability of a person to do something well
smell|動詞|聞、聞起來；（名詞）氣味|Something smells good in the kitchen.|廚房裡有東西聞起來好香。|smɛl|to have or notice a scent with your nose
prior|形容詞|先前的|No prior experience is needed.|不需要先前的經驗。|ˋpraɪɚ|happening or coming earlier in time
priority|名詞|優先事項|My family is my top priority.|家人是我的第一優先。|praɪˋɔrətɪ|the thing that is most important to do first
online|副詞|在網路上|I buy most things online.|我大多在網路上買東西。|ˋɑnˏlaɪn|on or using the internet
phrase|名詞|片語、說法|I learned a new phrase today.|我今天學了一個新片語。|frez|a group of words with one meaning
pilot|名詞|飛行員|My uncle is a pilot.|我叔叔是飛行員。|ˋpaɪlət|a person who flies an airplane
stable|形容詞|穩定的|I need a stable job.|我需要穩定的工作。|ˋstebəl|not likely to change or fall
merely|副詞|僅僅、只是|It was merely a suggestion.|那只是個建議。|ˋmɪrlɪ|only, simply, or nothing more than
resolution|名詞|決心；解析度|My New Year's resolution is to exercise more.|我的新年新希望是多運動。|ˏrɛzəˋluʃən|a promise to yourself to do something
communicate|動詞|溝通|We communicate by email.|我們用電子郵件溝通。|kəˋmjunəˏket|to give and exchange information
injury|名詞|受傷|He missed the game because of an injury.|他因傷缺席比賽。|ˋɪndʒərɪ|harm to a person's body
vast|形容詞|廣大的|The desert is vast and empty.|沙漠廣大而空曠。|væst|being very large in size or amount
exhibition|名詞|展覽|There is a photo exhibition downtown.|市中心有個攝影展。|ˏɛksəˋbɪʃən|a public show of art or other things
producer|名詞|製作人；生產者|The producer chose a new actor.|製作人選了一位新演員。|prəˋdusɚ|a person who manages the making of a film
regional|形容詞|地區的|This is a regional dish.|這是地方料理。|ˋridʒənəl|having to do with a particular area
immediate|形容詞|立即的|We need an immediate answer.|我們需要立即的答覆。|ɪˋmidɪɪt|done without delay; straight away
incident|名詞|事件|The incident happened last night.|事件發生在昨晚。|ˋɪnsədənt|something that happens, often something bad
childhood|名詞|童年|I had a happy childhood.|我有快樂的童年。|ˋtʃaɪldˏhʊd|the time when you are a child
draft|名詞|草稿|This is only the first draft.|這只是初稿。|dræft|an early piece of writing, not yet finished
slip|動詞|滑倒|Be careful not to slip on the ice.|小心別在冰上滑倒。|slɪp|to slide by accident and almost fall
accompany|動詞|陪伴|I will accompany you to the hospital.|我會陪你去醫院。|əˋkʌmpənɪ|to go somewhere with someone
politician|名詞|政治人物|I don't trust that politician.|我不信任那位政治人物。|ˏpɑləˋtɪʃən|someone who is active in politics
angry|形容詞|生氣的|Are you angry with me?|你在生我的氣嗎？|ˋæŋgrɪ|feeling strongly unhappy about something bad
knock|動詞|敲|Please knock before you come in.|進來前請先敲門。|nɑk|to hit something to get people's attention
seed|名詞|種子|We planted the seeds in April.|我們在四月播種。|sid|a small thing from which a new plant grows
salary|名詞|薪水|The salary is not very high.|薪水不太高。|ˋsælərɪ|money paid to an employee, often every month
illustrate|動詞|說明；畫插圖|Let me illustrate my point with an example.|讓我舉例說明我的重點。|ˋɪləˏstret|to explain something by giving examples
imply|動詞|暗示|I didn't mean to imply that.|我沒有暗示那個意思。|ɪmˋplaɪ|to suggest something, without saying it directly
breakfast|名詞|早餐|I had toast for breakfast.|我早餐吃了吐司。|ˋbrɛkfəst|the first meal of the day
temporary|形容詞|暫時的|This is only a temporary job.|這只是暫時的工作。|ˋtɛmpəˏrɛrɪ|continuing for a limited time, not permanent
liberal|形容詞|開明的、自由派的|My parents are quite liberal.|我爸媽相當開明。|ˋlɪbərəl|open to new ideas
lake|名詞|湖|The hotel is next to a lake.|飯店在湖邊。|lek|a large area of water surrounded by land
qualify|動詞|有資格|Do I qualify for a discount?|我有資格享有折扣嗎？|ˋkwɑləˏfaɪ|to have what is needed to get or do something
competitive|形容詞|競爭的、有競爭力的|It is a very competitive market.|這是競爭很激烈的市場。|kəmˋpɛtətɪv|with many people trying to win or do better
truly|副詞|真正地|I am truly sorry.|我真的很抱歉。|ˋtrulɪ|really; sincerely
hi|感嘆詞|嗨|Hi, how are you?|嗨，你好嗎？|haɪ|what you say when you meet someone; hello
yellow|形容詞|黃色的|She has a yellow raincoat.|她有一件黃色雨衣。|ˋjɛlo|color of lemons or the sun
habit|名詞|習慣|Biting your nails is a bad habit.|咬指甲是壞習慣。|ˋhæbɪt|the usual way of behaving; something often repeated
disk|名詞|磁碟、圓盤|The disk is almost full.|磁碟快滿了。|dɪsk|a flat, round object that stores computer data
core|名詞|核心|This is the core of the problem.|這是問題的核心。|kɔr|the central or most important part
emotional|形容詞|情緒的、感人的|It was an emotional moment.|那是個感人的時刻。|ɪˋmoʃənəl|related to deep feelings
aircraft|名詞|飛機、飛行器|The aircraft landed on time.|飛機準時降落。|ˋɛrˏkræft|a machine that can fly
self|名詞|自己、自我|He is not his usual self today.|他今天跟平常不太一樣。|sɛlf|the type of person you really are
metal|名詞|金屬|The door is made of metal.|這扇門是金屬做的。|ˋmɛtəl|a hard, shiny material such as iron or gold
existence|名詞|存在|I didn't know of its existence.|我不知道它的存在。|ɪgˋzɪstəns|the state of being present, alive, or real
bone|名詞|骨頭|The dog is chewing on a bone.|狗正在啃骨頭。|bon|a hard part inside a body
panel|名詞|面板；專家小組|The control panel is on the wall.|控制面板在牆上。|ˋpænəl|a flat board with controls on it
prime|形容詞|主要的、最好的|The prime minister will speak tonight.|首相今晚會發表談話。|praɪm|main; most important
appointment|名詞|預約|I have a dentist appointment at three.|我三點約了牙醫。|əˋpɔɪntmənt|a time arranged to meet someone
emphasize|動詞|強調|I want to emphasize this point.|我想強調這一點。|ˋɛmfəˏsaɪz|to stress the items that are important
maximum|形容詞|最大的；（名詞）最大量|What is the maximum speed?|最高速度是多少？|ˋmæksəməm|largest or greatest
effectively|副詞|有效地|We need to use our time effectively.|我們需要有效運用時間。|ɪˋfɛktɪvlɪ|in a way that produces the result you want
elsewhere|副詞|在別處|Let's look elsewhere.|我們去別的地方找吧。|ˋɛlsˏwɛr|in or to another or different place
bother|動詞|打擾；費心|Sorry to bother you.|抱歉打擾你。|ˋbɑðɚ|to annoy or interrupt someone
initiative|名詞|主動性；新措施|She took the initiative and called first.|她採取主動，先打了電話。|ɪˋnɪʃətɪv|the act of doing something first, without being told
sharp|形容詞|銳利的；急遽的|Be careful, the knife is sharp.|小心，刀子很利。|ʃɑrp|having a thin edge that cuts easily
diet|名詞|飲食；節食|I'm on a diet.|我正在節食。|ˋdaɪət|a plan to eat less; the food you usually eat
motion|名詞|動作、移動|Do not stand up while the bus is in motion.|公車行駛時請勿站起來。|ˋmoʃən|a movement; the way something moves
gray|形容詞|灰色的|He has gray hair.|他有一頭灰髮。|gre|color between black and white
plastic|名詞|塑膠|Please don't use plastic bags.|請不要使用塑膠袋。|ˋplæstɪk|a light, strong material made by a chemical process
complicate|動詞|使複雜|Don't complicate things.|不要把事情弄複雜。|ˋkɑmpləˏket|to make more difficult
discipline|名詞|紀律|Learning a language takes discipline.|學語言需要自律。|ˋdɪsəplɪn|control over yourself to keep doing something
disappoint|動詞|使失望|I don't want to disappoint you.|我不想讓你失望。|ˏdɪsəˋpɔɪnt|to not meet the expectations of others or yourself
boss|名詞|老闆、主管|My boss is on vacation.|我的主管在休假。|bɔs|a person who is in charge of you at work
assumption|名詞|假設|Your assumption was wrong.|你的假設是錯的。|əˋsʌmpʃən|something you believe to be so, but aren't sure of
freeze|動詞|結冰、冷凍|You can freeze the rest of the soup.|剩下的湯可以冷凍起來。|friz|to become hard because of very cold temperatures
extreme|形容詞|極端的|We had extreme heat last summer.|去年夏天極度炎熱。|ɪkˋstrim|very great in degree
passage|名詞|段落；通道|Read this passage and answer the questions.|讀這段文章，然後回答問題。|ˋpæsɪdʒ|a short part of a text
reputation|名詞|名聲|The restaurant has a good reputation.|這家餐廳名聲很好。|ˏrɛpjəˋteʃən|the opinion people have of someone or something
forth|副詞|向前；（back and forth）來回|He walked back and forth.|他來回走動。|fɔrθ|(back and forth) one way and then the other
negotiation|名詞|談判|The negotiations lasted three days.|談判持續了三天。|nɪˏgoʃɪˋeʃən|a formal discussion to reach an agreement
mechanism|名詞|機制、裝置|The lock has a simple mechanism.|這個鎖的構造很簡單。|ˋmɛkəˏnɪzəm|a set of moving parts that does a job
coat|名詞|外套|Put on your coat. It's cold.|穿上外套，外面很冷。|kot|a piece of clothing worn outdoors over other clothes
democracy|名詞|民主|Voting is important in a democracy.|在民主社會中，投票很重要。|dɪˋmɑkrəsɪ|a system in which people vote for their leaders
pocket|名詞|口袋|My keys are in my pocket.|我的鑰匙在口袋裡。|ˋpɑkɪt|a small cloth bag sewn into clothing to hold things
lucky|形容詞|幸運的|You are so lucky!|你真幸運！|ˋlʌkɪ|fortunate; having good things happen to you
crash|動詞|撞毀；當機|My computer crashed again.|我的電腦又當機了。|kræʃ|(of a computer) to stop working; to hit hard
observation|名詞|觀察|The nurse kept him under observation.|護理師讓他留院觀察。|ˏɑbzɚˋveʃən|the act of watching someone carefully
meat|名詞|肉|I don't eat meat.|我不吃肉。|mit|the parts of an animal eaten as food
concentration|名詞|專注力；濃度|Driving requires concentration.|開車需要專注。|ˏkɑnsənˋtreʃən|the act of giving all your attention to something
implication|名詞|影響、含意|Think about the implications of your decision.|想想你的決定會帶來什麼影響。|ˏɪmpləˋkeʃən|possible effects or results from an action or event
deserve|動詞|值得、應得|You deserve a rest.|你應該好好休息。|dɪˋzɝv|to have earned something good or bad
unusual|形容詞|不尋常的|She has an unusual name.|她的名字很特別。|ʌnˋjuʒuəl|not common; different from normal
defend|動詞|保護、辯護|He tried to defend his decision.|他試著為自己的決定辯護。|dɪˋfɛnd|to protect; to speak in support of
classic|形容詞|經典的；（名詞）經典|This is a classic movie.|這是一部經典電影。|ˋklæsɪk|known as one of the best of its kind
king|名詞|國王|The king lived in this castle.|國王曾住在這座城堡。|kɪŋ|a man who rules a country
interaction|名詞|互動|I enjoy the interaction with customers.|我喜歡和顧客互動。|ˏɪntɚˋækʃən|the act of talking or doing things with others
repair|動詞|修理|How much will it cost to repair this?|修理這個要多少錢？|rɪˋpɛr|to fix something that is broken; fix
collapse|動詞|倒塌、累倒|The old bridge collapsed in the storm.|那座舊橋在暴風雨中倒塌。|kəˋlæps|to suddenly fall down or break apart
borrow|動詞|借入|Can I borrow your pen?|我可以借你的筆嗎？|ˋbɑro|to take something and give it back later
fundamental|形容詞|基本的、根本的|Sleep is a fundamental need.|睡眠是基本的需求。|ˏfʌndəˋmɛntəl|relating to the most important parts of something
dish|名詞|菜餚；盤子|This is my favorite dish.|這是我最喜歡的一道菜。|dɪʃ|one kind of food in a meal; a plate
abroad|副詞|在國外|Have you ever lived abroad?|你住過國外嗎？|əˋbrɔd|in or to a foreign country
soul|名詞|靈魂|Music is good for the soul.|音樂對心靈有益。|sol|the spiritual part of a person
capable|形容詞|有能力的|She is a very capable nurse.|她是很能幹的護理師。|ˋkepəbəl|good at doing things; able
defeat|動詞|打敗；（名詞）失敗|They defeated the best team in the country.|他們打敗了全國最強的隊伍。|dɪˋfit|to win against someone
presidential|形容詞|總統的|The presidential election is in January.|總統大選在一月。|ˏprɛzəˋdɛnʃəl|relating to the president
perfectly|副詞|完美地、完全地|The shoes fit perfectly.|這雙鞋非常合腳。|ˋpɝfɪktlɪ|in a way that is exactly right
enhance|動詞|增進、提升|A little salt will enhance the flavor.|一點鹽可以提味。|ɪnˋhæns|to make something better; to improve
proud|形容詞|驕傲的|I'm so proud of you.|我真為你感到驕傲。|praʊd|pleased because of something you have done
emergency|名詞|緊急情況|Call this number in an emergency.|緊急情況請打這支電話。|ɪˋmɝdʒənsɪ|a sudden serious event needing immediate action
educational|形容詞|教育的|This is a fun educational game.|這是好玩的教育遊戲。|ˏɛdʒʊˋkeʃənəl|helping people to learn
distinguish|動詞|分辨|I can't distinguish the twins.|我分不出那對雙胞胎。|dɪˋstɪŋgwɪʃ|to see the difference between things
substantial|形容詞|大量的、可觀的|He earns a substantial salary.|他的薪水相當可觀。|səbˋstænʃəl|large in amount, quantity, or size
nearby|形容詞|附近的；（副詞）在附近|We had lunch at a nearby restaurant.|我們在附近的餐廳吃了午餐。|ˋnɪrˏbaɪ|not far away
manufacturer|名詞|製造商|Please contact the manufacturer.|請聯絡製造商。|ˏmænjəˋfæktʃərɚ|a person or company that makes a product
slide|動詞|滑動；（名詞）投影片|The door slides open.|這扇門是滑開的。|slaɪd|to move smoothly and easily, usually over a surface
valuable|形容詞|貴重的、有價值的|Keep valuable things in the safe.|貴重物品請放在保險箱。|ˋvæljəbəl|worth a lot of money
personally|副詞|就個人而言；親自|Personally, I prefer the blue one.|就我個人來說，我比較喜歡藍色的。|ˋpɝsənəlɪ|used to give your own opinion
breast|名詞|胸部、乳房|I cooked chicken breast for lunch.|我午餐煮了雞胸肉。|brɛst|the front part of a bird or a woman's chest
cope|動詞|應付（cope with）|How do you cope with stress?|你如何應付壓力？|kop|to deal well with something difficult
approximately|副詞|大約|The flight takes approximately two hours.|飛行時間大約兩小時。|əˋprɑksəmɪtlɪ|around; nearly; almost; about (a number)
accommodation|名詞|住宿|The price includes accommodation.|價格包含住宿。|əˏkɑməˋdeʃən|a place to stay, often a hotel
highlight|名詞|最精彩的部分；（動詞）強調|The highlight of the trip was the food.|這趟旅行的亮點是美食。|ˋhaɪˏlaɪt|the best or most interesting part of something
reporter|名詞|記者|A reporter asked him some questions.|記者問了他一些問題。|rɪˋpɔrtɚ|a person who finds and tells the news
climate|名詞|氣候|The climate here is mild.|這裡的氣候溫和。|ˋklaɪmɪt|the usual weather of a place
shirt|名詞|襯衫|This shirt needs ironing.|這件襯衫需要燙。|ʃɝt|a piece of clothing for the upper body
exception|名詞|例外|I can make an exception this time.|這次我可以破例。|ɪkˋsɛpʃən|someone or something that a rule does not include
corporation|名詞|大公司、企業|She works for a large corporation.|她在一家大企業上班。|ˏkɔrpəˋreʃən|a big company or a combination of several companies
chip|名詞|洋芋片；晶片|Don't eat the whole bag of chips.|別把整包洋芋片吃完。|tʃɪp|a thin piece of fried potato
winner|名詞|贏家|The winner gets a free trip.|優勝者可獲得免費旅行。|ˋwɪnɚ|the person who wins a game or prize
encounter|動詞|遇到（困難等）|Did you encounter any problems?|你有遇到任何問題嗎？|ɪnˋkaʊntɚ|to meet a problem or something new
brown|形容詞|棕色的|He has brown eyes.|他有棕色的眼睛。|braʊn|of the color of coffee, wood, or chocolate
breathe|動詞|呼吸|Breathe in slowly.|慢慢吸氣。|brið|to move air into and out of your lungs
excuse|動詞|原諒；（名詞）藉口|Excuse me, where is the exit?|不好意思，請問出口在哪裡？|ɪkˋskjuz|to forgive someone for something small
partly|副詞|部分地|It was partly my fault.|這有一部分是我的錯。|ˋpɑrtlɪ|in part; not completely
tennis|名詞|網球|Do you play tennis?|你打網球嗎？|ˋtɛnɪs|a game played by hitting a ball over a net
urban|形容詞|都市的|Urban life can be stressful.|都市生活可能壓力很大。|ˋɝbən|concerning a city; located in a city
confuse|動詞|使困惑、搞混|These rules always confuse me.|這些規則總是讓我搞混。|kənˋfjuz|to make something unclear or hard to understand
southern|形容詞|南方的|I grew up in southern Taiwan.|我在台灣南部長大。|ˋsʌðɚn|in or from the south
output|名詞|產量、輸出|The factory doubled its output.|這家工廠的產量加倍了。|ˋaʊtˏpʊt|the amount of something that is produced
beauty|名詞|美、美麗|The beauty of the lake surprised us.|湖的美讓我們很驚訝。|ˋbjutɪ|the quality of being physically or visually attractive
massive|形容詞|巨大的|A massive tree fell on the road.|一棵巨大的樹倒在路上。|ˋmæsɪv|very big; very large and heavy
install|動詞|安裝|Can you help me install this app?|你可以幫我安裝這個應用程式嗎？|ɪnˋstɔl|to put in a machine or program so it can be used
calculate|動詞|計算|Let me calculate the total.|讓我算一下總數。|ˋkælkjəˏlet|to find an answer using mathematics
mouse|名詞|老鼠；滑鼠|There is a mouse in the kitchen.|廚房裡有一隻老鼠。|maʊs|a small animal with fur and a long tail
mathematics|名詞|數學|He teaches mathematics at a high school.|他在高中教數學。|ˏmæθəˋmætɪks|the study of numbers and shapes
upper|形容詞|上面的|My office is on the upper floor.|我的辦公室在樓上。|ˋʌpɚ|higher in position
creation|名詞|創造、作品|The creation of new jobs is important.|創造新的工作機會很重要。|krɪˋeʃən|the act of making something
occupy|動詞|占據、使用|Books occupy most of my desk.|書占據了我大半張書桌。|ˋɑkjəˏpaɪ|to fill a time, a space, or an area
outline|名詞|大綱；輪廓|Write an outline before you start.|開始寫之前先列大綱。|ˋaʊtˏlaɪn|the main ideas of something, without details
sufficient|形容詞|足夠的|We have sufficient food for three days.|我們有足夠三天吃的食物。|səˋfɪʃənt|as much as is needed; enough
update|動詞|更新；（名詞）最新消息|Please update your phone number.|請更新你的電話號碼。|ʌpˋdet|to change something by adding the most recent information
luck|名詞|運氣|Good luck with your interview!|祝你面試順利！|lʌk|good or bad things that happen by chance
preserve|動詞|保存、保護|We must preserve these old buildings.|我們必須保存這些老建築。|prɪˋzɝv|to keep something in an unchanged or perfect condition
split|動詞|分開、平分|Let's split the bill.|我們平分帳單吧。|splɪt|to break something into pieces or divide something
swing|動詞|擺動；（名詞）鞦韆|Swing your arms as you walk.|走路時擺動手臂。|swɪŋ|to move forward and back, or from side to side
illness|名詞|疾病|She is recovering from a long illness.|她久病後正在康復。|ˋɪlnɪs|an unhealthy condition of the mind or body
journalist|名詞|記者|The journalist wrote about the war.|那位記者寫了關於戰爭的報導。|ˋdʒɝnəlɪst|a person who writes news stories
sudden|形容詞|突然的|There was a sudden noise.|突然有個聲響。|ˋsʌdən|happening or done quickly or unexpectedly
advertisement|名詞|廣告|I saw your advertisement online.|我在網路上看到你們的廣告。|ˏædvɚˋtaɪzmənt|a notice that tells people about a product
consistent|形容詞|一致的、持續穩定的|You need to be consistent with practice.|你需要持續練習。|kənˋsɪstənt|always acting or happening in the same way
originally|副詞|原本|I'm originally from Tainan.|我原本是台南人。|əˋrɪdʒənəlɪ|at first; in the beginning
aside|副詞|在旁邊、撥出|I set aside some money every month.|我每個月都存下一些錢。|əˋsaɪd|to the side; out of the way; for later use
comfort|名詞|舒適；安慰|I choose shoes for comfort.|我選鞋子看舒適度。|ˋkʌmfɚt|the state of feeling relaxed
secondly|副詞|其次|Secondly, it is too expensive.|其次，它太貴了。|ˋsɛkəndlɪ|used to give a point or reason after the first
severe|形容詞|嚴重的|He has a severe headache.|他頭痛得很厲害。|səˋvɪr|very bad; very serious
gene|名詞|基因|Scientists found a gene for red hair.|科學家發現了一個與紅髮有關的基因。|dʒin|a part of a cell that is passed on from parents
prospect|名詞|前景、可能性|The job has good prospects.|這份工作前景不錯。|ˋprɑspɛkt|(prospects) the chance of future success
snow|名詞|雪；（動詞）下雪|The children are playing in the snow.|孩子們在雪中玩耍。|sno|soft, white pieces of ice that fall from the sky
plot|名詞|情節|The plot of the movie was confusing.|電影的情節很難懂。|plɑt|the events that make up a story
neck|名詞|脖子|My neck is stiff this morning.|我今天早上脖子很僵硬。|nɛk|a part of the body joining the head and the body
criteria|名詞|標準、條件|What are the criteria for the prize?|得獎的標準是什麼？|kraɪˋtɪrɪə|the standards used to make a decision
primarily|副詞|主要地|This room is primarily for guests.|這個房間主要是給客人用的。|praɪˋmɛrəlɪ|mainly
integrate|動詞|整合|We want to integrate the two systems.|我們想整合這兩個系統。|ˋɪntəˏgret|to combine together; make into one thing
criticism|名詞|批評|He doesn't take criticism well.|他不太能接受批評。|ˋkrɪtɪˏsɪzəm|comments about what is bad in something
convention|名詞|大會；慣例|The convention is held every year.|這個大會每年舉行。|kənˋvɛnʃən|a large meeting of people with the same interest
bet|動詞|打賭|I bet you can't do it.|我打賭你做不到。|bɛt|to be sure of something; to risk money on a result
retain|動詞|保留|Please retain your receipt.|請保留你的收據。|rɪˋten|to continue to have or use something; to keep
sequence|名詞|順序|Put the pictures in the right sequence.|把圖片按正確的順序排好。|ˋsikwəns|an ordered group of related events or things
plain|形容詞|簡單樸素的；原味的|I'd like plain yogurt, please.|我要原味優格。|plen|simple, with nothing added
volunteer|名詞|志工；（動詞）自願|She is a volunteer at the hospital.|她是醫院的志工。|ˏvɑlənˋtɪr|someone who works willingly without pay
rural|形容詞|鄉村的|They moved to a rural area.|他們搬到鄉下地區。|ˋrʊrəl|of the countryside, not the city
calm|形容詞|冷靜的、平靜的|Try to stay calm.|試著保持冷靜。|kɑm|relaxed and not worried or angry
abandon|動詞|拋棄、放棄|They had to abandon the car in the snow.|他們不得不把車丟在雪地裡。|əˋbændən|to leave something and not come back
examination|名詞|檢查；考試|The doctor gave him a full examination.|醫生為他做了全身檢查。|ɪgˏzæməˋneʃən|a careful look at something; a test
silence|名詞|安靜、沉默|We sat in silence.|我們沉默地坐著。|ˋsaɪləns|no sound or noise
rapidly|副詞|快速地|The city is growing rapidly.|這個城市正快速發展。|ˋræpɪdlɪ|with great speed
efficient|形容詞|有效率的|This machine is very efficient.|這台機器很有效率。|ɪˋfɪʃənt|able to work well without waste
revolution|名詞|革命|The internet started a revolution in business.|網路在商業界引發了一場革命。|ˏrɛvəˋluʃən|a very big change in how things are done
delight|名詞|高興|The children laughed with delight.|孩子們開心地笑了。|dɪˋlaɪt|a strong feeling of great pleasure and happiness
spell|動詞|拼字|Can you spell your last name?|你可以拼出你的姓嗎？|spɛl|to say or write the letters of a word in order
premise|名詞|前提；（premises）場所|His premise was wrong from the start.|他的前提一開始就錯了。|ˋprɛmɪs|an idea that an argument is based on
lean|動詞|傾斜、靠|Don't lean on the door.|不要靠在門上。|lin|to rest your body against something
dramatic|形容詞|戲劇性的、劇烈的|There was a dramatic change in the weather.|天氣有劇烈的變化。|drəˋmætɪk|sudden and extreme
differ|動詞|不同|Our opinions differ on this.|我們對這件事意見不同。|ˋdɪfɚ|to be not the same as others
grateful|形容詞|感激的|I'm grateful for your support.|我很感謝你的支持。|ˋgretfəl|feeling or showing thanks; thankful
protein|名詞|蛋白質|Eggs are a good source of protein.|蛋是很好的蛋白質來源。|ˋprotɪɪn|a substance in food that helps the body grow
bike|名詞|腳踏車|I ride my bike to work.|我騎腳踏車上班。|baɪk|a vehicle with two wheels that you ride
distribute|動詞|分發|Volunteers will distribute the food.|志工會分發食物。|dɪˋstrɪbjut|to give things out to many people
intellectual|形容詞|智力的、知識的|Chess is an intellectual game.|西洋棋是動腦的遊戲。|ˏɪntəˋlɛktʃuəl|about thinking and using your mind
derive|動詞|源自（derive from）；得到|Many English words derive from Latin.|很多英文字源自拉丁文。|dɪˋraɪv|to come from something else
crucial|形容詞|非常重要的|Your support is crucial to us.|你的支持對我們非常重要。|ˋkruʃəl|extremely important
unemployment|名詞|失業|Unemployment is falling this year.|今年失業率正在下降。|ˏʌnɪmˋplɔɪmənt|the state of not having a job
wheel|名詞|輪子；方向盤|One wheel of my suitcase is broken.|我行李箱的一個輪子壞了。|wil|a round thing that turns under a vehicle
crop|名詞|農作物|Rice is the main crop here.|稻米是這裡的主要作物。|krɑp|plants grown on a farm for food, such as rice
minority|名詞|少數|Only a minority of people disagreed.|只有少數人不同意。|məˋnɔrətɪ|less than half of a group
origin|名詞|起源|What is the origin of this word?|這個字的起源是什麼？|ˋɔrɪdʒɪn|the point at which something begins or is created
interpretation|名詞|解釋、詮釋|That is only one interpretation.|那只是其中一種解釋。|ɪnˏtɝprɪˋteʃən|an explanation or opinion of the meaning of something
gentleman|名詞|紳士、先生|This gentleman needs some help.|這位先生需要幫忙。|ˋdʒɛntəlmən|a polite word for a man
drama|名詞|戲劇|I love Korean drama.|我愛看韓劇。|ˋdrɑmə|a serious story shown on TV or in a theater
landscape|名詞|風景|The landscape here is beautiful.|這裡的風景很美。|ˋlændˏskep|everything you can see in an area of land
educate|動詞|教育|We need to educate people about health.|我們需要教大家健康知識。|ˋɛdʒʊˏket|to teach people about something
toy|名詞|玩具|This toy needs two batteries.|這個玩具需要兩顆電池。|tɔɪ|a thing that children play with
fault|名詞|過錯|It's not your fault.|這不是你的錯。|fɔlt|responsibility for a mistake
exhibit|動詞|展出；（名詞）展覽品|The museum will exhibit his paintings.|博物館將展出他的畫作。|ɪgˋzɪbɪt|to display or make available for people to see
minor|形容詞|輕微的、次要的|It's only a minor injury.|只是輕傷而已。|ˋmaɪnɚ|small and not serious
hunt|動詞|打獵；尋找|Lions hunt at night.|獅子在夜間獵食。|hʌnt|to search for and kill animals for food
storm|名詞|暴風雨|A big storm is coming.|有個大風暴要來了。|stɔrm|bad weather with a lot of rain, snow, and strong winds
thick|形容詞|厚的、濃的|This book is very thick.|這本書很厚。|θɪk|large in distance from one side to the other
achievement|名詞|成就|Finishing the race was a great achievement.|跑完比賽是很大的成就。|əˋtʃivmənt|something good that you have successfully done
negotiate|動詞|談判、協商|You can negotiate the price.|你可以議價。|nɪˋgoʃɪˏet|to have a formal discussion to reach an agreement
dominate|動詞|主導、支配|One company dominates the market.|一家公司獨占了市場。|ˋdɑməˏnet|to have the most power or control
supplier|名詞|供應商|We need to find a new supplier.|我們需要找新的供應商。|səˋplaɪɚ|an organization that provides a product or service
prize|名詞|獎品、獎|She won first prize.|她得了第一名。|praɪz|something that is won in a contest or given as an award
typically|副詞|通常|I typically work until six.|我通常工作到六點。|ˋtɪpɪklɪ|in a normal or usual way
peer|名詞|同儕|It's hard to resist peer pressure.|同儕壓力很難抗拒。|pɪr|a person of the same age or group as you
pension|名詞|退休金|My father lives on his pension.|我爸爸靠退休金生活。|ˋpɛnʃən|regular payments you receive after you retire
wing|名詞|翅膀；機翼|The bird hurt its wing.|這隻鳥的翅膀受傷了。|wɪŋ|the part of a bird used for flying
acquisition|名詞|獲得；收購|The acquisition cost the company millions.|這次收購花了公司數百萬元。|ˏækwəˋzɪʃən|the act of getting or buying something
laughter|名詞|笑聲|I heard laughter from the next room.|我聽到隔壁房間傳來笑聲。|ˋlæftɚ|the sound of people laughing
deeply|副詞|深深地|I'm deeply sorry for the mistake.|我為這個錯誤深感抱歉。|ˋdiplɪ|very much; in a strong way
recognition|名詞|認可；辨識|She deserves recognition for her work.|她的工作值得肯定。|ˏrɛkəgˋnɪʃən|praise or thanks for what someone has done
electricity|名詞|電|The electricity went off during the storm.|暴風雨時停電了。|ɪlɛkˋtrɪsətɪ|the power used for lights and machines
assistance|名詞|協助|Do you need any assistance?|你需要任何協助嗎？|əˋsɪstəns|the act of helping someone
roof|名詞|屋頂|The roof is leaking.|屋頂在漏水。|ruf|the top cover of a building
retirement|名詞|退休|He is saving for his retirement.|他正在為退休存錢。|rɪˋtaɪɚmənt|the time after someone stops working because of age
respectively|副詞|分別地|Amy and Ben are six and nine, respectively.|艾咪和班分別是六歲和九歲。|rɪˋspɛktɪvlɪ|in the order people or things were mentioned
variation|名詞|變化、差異|There is little variation in the price.|價格沒什麼變化。|ˏvɛrɪˋeʃən|a change or difference in amount or level
ultimately|副詞|最終|Ultimately, the decision is yours.|最終還是由你決定。|ˋʌltəmɪtlɪ|finally, after doing other things
proof|名詞|證明|Do you have proof of payment?|你有付款證明嗎？|pruf|information which shows that something is true or correct
soil|名詞|土壤|The soil here is good for vegetables.|這裡的土壤適合種菜。|sɔɪl|the top layer of earth in which plants grow
smart|形容詞|聰明的|She is a smart student.|她是個聰明的學生。|smɑrt|clever; quick to learn and understand
layer|名詞|層|The cake has three layers.|這個蛋糕有三層。|ˋleɚ|one flat part that lies on top of another
upset|形容詞|難過的、不高興的|Why are you so upset?|你為什麼這麼難過？|ʌpˋsɛt|troubled, worried, or angry
tooth|名詞|牙齒|I have a sore tooth.|我有一顆牙齒很痛。|tuθ|a hard, white thing in the mouth used for biting
representation|名詞|代表、呈現|The painting is a representation of city life.|這幅畫呈現了城市生活。|ˏrɛprɪzɛnˋteʃən|something that shows or describes another thing
preparation|名詞|準備|The meal needs very little preparation.|這道餐點幾乎不需要準備。|ˏprɛpəˋreʃən|the act of getting ready for something
dispute|名詞|爭執、糾紛|They had a dispute over money.|他們因為錢起了糾紛。|dɪˋspjut|an argument between two people or groups
agenda|名詞|議程|What is on the agenda today?|今天的議程有什麼？|əˋdʒɛndə|a list of subjects that people will discuss at a meeting
emphasis|名詞|強調、重點|The school puts emphasis on reading.|這所學校重視閱讀。|ˋɛmfəsɪs|special importance given to something
edition|名詞|版本（書）|This is the second edition of the book.|這是這本書的第二版。|əˋdɪʃən|a particular version of something that is sold to the public
silver|名詞|銀；（形容詞）銀色的|She likes silver more than gold.|比起黃金，她更喜歡銀飾。|ˋsɪlvɚ|a shiny, light gray metal used for jewelry
entertainment|名詞|娛樂|There is live entertainment every night.|每晚都有現場表演。|ˏɛntɚˋtenmənt|shows, music, and other things people enjoy
honest|形容詞|誠實的|To be honest, I don't like it.|老實說，我不喜歡。|ˋɑnɪst|telling the truth
undertake|動詞|承擔、著手做|We will undertake a study next year.|我們明年將著手一項研究。|ˏʌndɚˋtek|to agree to do something and begin it
retail|名詞|零售|I have worked in retail for ten years.|我在零售業工作十年了。|ˋritel|the business of selling things to the public
wire|名詞|電線、金屬線|Don't touch that wire.|別碰那條電線。|waɪr|a long, thin piece of metal
unlikely|形容詞|不太可能的|It is unlikely to rain today.|今天不太可能下雨。|ʌnˋlaɪklɪ|probably not going to happen
gay|形容詞|同性戀的|His brother is gay.|他弟弟是同志。|ge|attracted to people of the same sex
publication|名詞|出版（物）|The book is ready for publication.|這本書準備好要出版了。|ˏpʌblɪˋkeʃən|the act of printing a book for people to buy
slight|形容詞|輕微的|I have a slight headache.|我有點頭痛。|slaɪt|very small in degree or amount
unknown|形容詞|未知的|The cause of the fire is unknown.|火災的原因不明。|ʌnˋnon|not known
framework|名詞|架構|We need a clear framework for the project.|這個專案需要清楚的架構。|ˋfremˏwɝk|a basic structure of something
zone|名詞|區域|This is a no smoking zone.|這裡是禁菸區。|zon|an area of space used for a particular reason
restrict|動詞|限制|I try to restrict my sugar intake.|我盡量限制糖分攝取。|rɪˋstrɪkt|to keep something within a limit
trace|名詞|蹤跡；（動詞）追蹤|He left without a trace.|他消失得無影無蹤。|tres|a sign that someone or something was there
inch|名詞|英寸|The screen is thirteen inches wide.|螢幕寬十三英寸。|ɪntʃ|a unit of length, about 2.5 centimeters
equivalent|形容詞|相等的|One mile is equivalent to 1.6 kilometers.|一英里等於 1.6 公里。|ɪˋkwɪvələnt|equal in value, amount, or meaning
solid|形容詞|固體的；堅固的|The table is made of solid wood.|這張桌子是實木做的。|ˋsɑlɪd|hard and firm, with no empty space inside
enterprise|名詞|企業|She runs a small enterprise.|她經營一家小企業。|ˋɛntɚˏpraɪz|a business or organization
elderly|形容詞|年長的|Please give this seat to elderly people.|請把這個座位讓給年長者。|ˋɛldɚlɪ|a polite word for "old", used about people
owe|動詞|欠|I owe you ten dollars.|我欠你十美元。|o|to have to pay money back to someone
governor|名詞|州長|The governor visited our town.|州長來訪我們的小鎮。|ˋgʌvɚnɚ|a person who leads a state or province
uniform|名詞|制服|Do you wear a uniform at school?|你在學校要穿制服嗎？|ˋjunəˏfɔrm|the special clothes worn by a group or school
port|名詞|港口|The ship arrived at the port.|船抵達了港口。|pɔrt|a place where ships stop to load and unload
pitch|動詞|投（球）；（名詞）音高|He can pitch the ball very fast.|他能投出很快的球。|pɪtʃ|to throw a ball to the batter in baseball
arrival|名詞|抵達|Call me on your arrival.|你抵達時打電話給我。|əˋraɪvəl|the act of getting to a place
contemporary|形容詞|當代的|I like contemporary art.|我喜歡當代藝術。|kənˋtɛmpəˏrɛrɪ|of the present time; modern
gate|名詞|大門；登機門|Our flight leaves from gate five.|我們的班機從五號登機門出發。|get|a door in a fence; an airport exit to a plane
ease|名詞|容易；（動詞）減輕|She passed the exam with ease.|她輕鬆通過了考試。|iz|the state of being easy
beer|名詞|啤酒|Would you like a cold beer?|你想來杯冰啤酒嗎？|bɪr|an alcoholic drink that is made from wheat or grains
specialist|名詞|專科醫生、專家|You need to see a specialist.|你需要看專科醫生。|ˋspɛʃəlɪst|a doctor or expert in one special area
assure|動詞|向…保證|I assure you that it is safe.|我向你保證這很安全。|əˋʃʊr|to tell someone that something is surely true
profile|名詞|個人檔案|I updated my profile picture.|我更新了大頭貼照。|ˋprofaɪl|a short description of a person on a website
mood|名詞|心情|She is in a good mood today.|她今天心情很好。|mud|the way you feel at a particular time
episode|名詞|（影集）一集|Did you watch the last episode?|你看了最後一集嗎？|ˋɛpəˏsod|one part of a TV or radio story
crack|名詞|裂縫；（動詞）裂開|There is a crack in the window.|窗戶上有條裂縫。|kræk|a thin line where something is broken
numerous|形容詞|許多的|I have been there numerous times.|我去過那裡很多次。|ˋnumərəs|existing in large numbers
submit|動詞|提交|Please submit your report by Monday.|請在星期一前交報告。|səbˋmɪt|to give a document to someone in charge
symptom|名詞|症狀|A fever is a common symptom.|發燒是常見的症狀。|ˋsɪmptəm|a sign that you have an illness
virtually|副詞|幾乎|The two bags are virtually the same.|這兩個包包幾乎一樣。|ˋvɝtʃuəlɪ|almost completely
era|名詞|時代|It was the end of an era.|那是一個時代的結束。|ˋɪrə|a period of time in history
coverage|名詞|報導；涵蓋範圍|The news coverage was unfair.|這則新聞報導不公平。|ˋkʌvərɪdʒ|the way the news reports something
tension|名詞|緊張、張力|You could feel the tension in the room.|你能感受到房間裡的緊張氣氛。|ˋtɛnʃən|a feeling of worry when people cannot relax
cable|名詞|電纜、線|I need a longer cable.|我需要長一點的線。|ˋkebəl|a thick wire that carries electricity or signals
sensitive|形容詞|敏感的|She has sensitive skin.|她是敏感性肌膚。|ˋsɛnsətɪv|easily hurt or damaged
nervous|形容詞|緊張的|I'm nervous about the interview.|我對面試感到緊張。|ˋnɝvəs|worried or a little afraid
input|名詞|意見；輸入|Thank you for your input.|謝謝你提供意見。|ˋɪnˏpʊt|ideas or advice that you give
isolate|動詞|隔離、孤立|The hospital had to isolate the patient.|醫院必須隔離那位病人。|ˋaɪsəˏlet|to keep someone apart from other people
prisoner|名詞|囚犯|The prisoner escaped last night.|那名囚犯昨晚逃走了。|ˋprɪzənɚ|a person who is kept in prison
eliminate|動詞|消除|You can't eliminate every risk.|你無法消除所有風險。|ɪˋlɪməˏnet|to completely remove; to get rid of
tight|形容詞|緊的|These jeans are too tight.|這條牛仔褲太緊了。|taɪt|fitting very close to the body
wet|形容詞|濕的|Your hair is still wet.|你的頭髮還是濕的。|wɛt|covered or soaked with a liquid; not dry
secondary|形容詞|次要的；中學的|Price is secondary. Quality comes first.|價格是次要的，品質第一。|ˋsɛkənˏdɛrɪ|less important than something else
welfare|名詞|福祉、福利|We care about the welfare of animals.|我們關心動物的福祉。|ˋwɛlˏfɛr|health, safety, and happiness
recruit|動詞|招募|We plan to recruit ten new workers.|我們打算招募十名新員工。|rɪˋkrut|to get people to come and work, join, or study with you
exclude|動詞|排除|The price excludes tax.|這個價格不含稅。|ɪkˋsklud|to not include something
string|名詞|細繩、線|Tie the box with string.|用繩子把盒子綁起來。|strɪŋ|thin rope
cloud|名詞|雲|There isn't a cloud in the sky.|天上一朵雲也沒有。|klaʊd|a white or gray mass in the sky that can bring rain
persuade|動詞|說服|I persuaded her to join us.|我說服她加入我們。|pɚˋswed|to make someone agree by giving reasons
inspire|動詞|激勵、啟發|Good teachers inspire their students.|好老師能啟發學生。|ɪnˋspaɪr|to make someone want to do something good
grand|形容詞|盛大的、宏偉的|The hotel has a grand entrance.|這家飯店的入口很氣派。|grænd|large and impressive
hence|副詞|因此|It is handmade, hence the high price.|它是手工製的，因此價格高。|hɛns|for this reason
crew|名詞|全體機組人員、團隊|The crew was very friendly.|機組人員很友善。|kru|the people who work on a ship or plane
phenomenon|名詞|現象|This is a natural phenomenon.|這是自然現象。|fəˋnɑməˏnɑn|something that happens and can be studied
pupil|名詞|學生（英式）|There are twenty pupils in the class.|這個班有二十名學生。|ˋpjupəl|a child who is taught in a school
false|形容詞|錯誤的、假的|Is this statement true or false?|這個敘述是對還是錯？|fɔls|not true; not real
assist|動詞|協助|The staff will assist you.|工作人員會協助您。|əˋsɪst|to help
restore|動詞|恢復、修復|They restored the old church.|他們修復了那座老教堂。|rɪˋstɔr|to make something old look good again
formula|名詞|公式；配方|Do you remember the formula?|你記得那個公式嗎？|ˋfɔrmjələ|a rule in math or science shown in symbols
alter|動詞|改變、修改|We had to alter our plans.|我們不得不改變計畫。|ˋɔltɚ|to make a change to something
perceive|動詞|認為、察覺|How do others perceive you?|別人怎麼看你？|pɚˋsiv|to see or think of something in a certain way
routine|名詞|例行公事|Reading is part of my morning routine.|閱讀是我早晨例行的事。|ruˋtin|the things you do in the same order every day
sink|名詞|水槽；（動詞）下沉|The dishes are in the sink.|碗盤在水槽裡。|sɪŋk|a bowl with a tap, used for washing dishes
stare|動詞|盯著看|It's rude to stare at people.|盯著人看不禮貌。|stɛr|to look at someone or something for a long time
anymore|副詞|（不）再|I don't live there anymore.|我不住那裡了。|ˏɛnɪˋmɔr|now, after being different in the past (with "not")
hero|名詞|英雄|My father is my hero.|我爸爸是我的英雄。|ˋhɪro|a person you admire for being brave or good
supporter|名詞|支持者|He is a supporter of the local team.|他是當地球隊的支持者。|səˋpɔrtɚ|a person who likes and helps a team or idea
convert|動詞|轉換|We converted the garage into an office.|我們把車庫改成了辦公室。|kənˋvɝt|to change something into a different form
steady|形容詞|穩定的|She has a steady job.|她有份穩定的工作。|ˋstɛdɪ|staying the same; not likely to stop or change
meter|名詞|公尺；計量表|The pool is two meters deep.|泳池有兩公尺深。|ˋmitɚ|a unit of length equal to 100 centimeters
truck|名詞|卡車|A truck is blocking the road.|一輛卡車擋住了路。|trʌk|a large road vehicle used to carry things
nose|名詞|鼻子|My nose is running.|我在流鼻水。|noz|a part of the face used for breathing and smelling
beside|介系詞|在…旁邊|Come and sit beside me.|來坐我旁邊。|bɪˋsaɪd|by the side of something; next to something
sail|動詞|航行|We sailed around the island.|我們繞著島航行。|sel|to travel on water in a ship or boat
disaster|名詞|災難|The dinner was a disaster.|那頓晚餐糟透了。|dɪˋzæstɚ|something that causes a lot of harm or damage
pace|名詞|步調、速度|You can learn at your own pace.|你可以按自己的步調學習。|pes|the speed at which someone or something moves or happens
heavily|副詞|大量地、嚴重地|It rained heavily last night.|昨晚下大雨。|ˋhɛvəlɪ|a lot or to a great degree
devote|動詞|奉獻、投入|She devotes her weekends to her children.|她把週末都留給孩子。|dɪˋvot|to give your time or energy to something
terrorist|名詞|恐怖分子|The police stopped a terrorist attack.|警方阻止了一起恐怖攻擊。|ˋtɛrərɪst|a person who uses fear or violence for a political purpose
justify|動詞|證明…有理|How can you justify the cost?|你如何證明這筆費用合理？|ˋdʒʌstəˏfaɪ|to give a good reason for something
vital|形容詞|極重要的|Water is vital for life.|水對生命極為重要。|ˋvaɪtəl|necessary; very important
fascinate|動詞|使著迷|Space has always fascinated me.|太空一直讓我著迷。|ˋfæsəˏnet|to interest someone very much
external|形容詞|外部的|This cream is for external use only.|這種藥膏僅供外用。|ɪkˋstɝnəl|outside of something
spare|形容詞|備用的；空閒的|Do you have a spare key?|你有備用鑰匙嗎？|spɛr|extra; kept to use if needed
whenever|連接詞|每當、無論何時|Call me whenever you want.|你隨時都可以打電話給我。|wɛnˋɛvɚ|at any or every time that
depression|名詞|憂鬱（症）|Exercise can help with depression.|運動有助於改善憂鬱。|dɪˋprɛʃən|a feeling of great sadness that lasts a long time
guilty|形容詞|內疚的；有罪的|I feel guilty about lying to her.|我對她說謊，覺得很內疚。|ˋgɪltɪ|feeling bad because you did something wrong
underlie|動詞|是…的根本原因|Several problems underlie the delay.|延誤背後有好幾個問題。|ˏʌndɚˋlaɪ|to be the real cause of something
mom|名詞|媽媽|My mom calls me every Sunday.|我媽每週日都打電話給我。|mɑm|mother
distinction|名詞|區別|There is a clear distinction between the two.|這兩者之間有明確的區別。|dɪˋstɪŋkʃən|a clear difference between two things
satisfaction|名詞|滿足、滿意|I get satisfaction from my work.|我從工作中得到滿足。|ˏsætɪsˋfækʃən|a happy feeling because of something that you did
incorporate|動詞|納入|We will incorporate your ideas into the plan.|我們會把你的想法納入計畫。|ɪnˋkɔrpəˏret|to include or involve as part of something else
pour|動詞|倒（液體）|Can you pour me some tea?|可以幫我倒點茶嗎？|pɔr|to make a liquid flow from one container into another
sweep|動詞|掃|Please sweep the floor.|請掃地。|swip|to clean a floor with a broom
obligation|名詞|義務|You are under no obligation to buy.|您沒有購買的義務。|ˏɑbləˋgeʃən|something you must do
sir|名詞|先生（尊稱）|Can I help you, sir?|先生，需要幫忙嗎？|sɝ|a polite word used when speaking to a man
evaluate|動詞|評估|We need to evaluate the results.|我們需要評估結果。|ɪˋvæljuˏet|to judge how good or useful something is
anger|名詞|憤怒|He couldn't hide his anger.|他藏不住怒氣。|ˋæŋgɚ|the strong feeling of being angry
pub|名詞|酒館|We met at the pub after work.|我們下班後在酒館碰面。|pʌb|a place that sells alcohol and food, as in Britain
perception|名詞|看法、感知|The public perception of the company is good.|大眾對這家公司的看法不錯。|pɚˋsɛpʃən|the way people see or understand something
naturally|副詞|自然地；當然|She is naturally shy.|她天生害羞。|ˋnætʃərəlɪ|in a way you were born with; as you would expect
currency|名詞|貨幣|Where can I exchange currency?|哪裡可以換外幣？|ˋkɝənsɪ|the money that a country uses
database|名詞|資料庫|Your name is not in our database.|您的名字不在我們的資料庫中。|ˋdetəˏbes|information stored in a computer in an organized way
initially|副詞|起初|Initially, I didn't like the job.|起初我不喜歡這份工作。|ɪˋnɪʃəlɪ|at the beginning
territory|名詞|領土、地盤|The cat is protecting its territory.|那隻貓在保護牠的地盤。|ˋtɛrɪˏtɔrɪ|an area that a person, country, or animal controls
stream|名詞|小溪；（動詞）串流播放|We crossed a small stream.|我們越過一條小溪。|strim|a small river
rarely|副詞|很少|I rarely eat fast food.|我很少吃速食。|ˋrɛrlɪ|not often
height|名詞|高度、身高|What is your height?|你的身高是多少？|haɪt|how tall or high something is
apparent|形容詞|明顯的|He left for no apparent reason.|他沒有明顯的理由就離開了。|əˋpærənt|easy to see or understand
western|形容詞|西方的|I like both Chinese and Western food.|中式和西式料理我都喜歡。|ˋwɛstɚn|of Europe and America; in or from the west
expansion|名詞|擴張|The company is planning an expansion.|公司正在計畫擴張。|ɪkˋspænʃən|the act of expanding or becoming bigger
constantly|副詞|不斷地|My phone is constantly ringing.|我的手機一直響。|ˋkɑnstəntlɪ|happening a lot or all the time
muscle|名詞|肌肉|I pulled a muscle at the gym.|我在健身房拉傷了肌肉。|ˋmʌsəl|a part of the body that you use to move
scare|動詞|驚嚇|You scared me!|你嚇到我了！|skɛr|to make someone feel frightened or worried
badly|副詞|很糟地；非常|I slept badly last night.|我昨晚睡得很差。|ˋbædlɪ|not in a good way; not as wanted or liked
everyday|形容詞|日常的|These are my everyday shoes.|這是我平常穿的鞋。|ˋɛvrɪˏde|used or seen every day; ordinary
boundary|名詞|界線|The river is the boundary between the two towns.|這條河是兩個城鎮的界線。|ˋbaʊndərɪ|a line where one area ends and another begins
ratio|名詞|比例|The ratio of men to women is equal.|男女比例相等。|ˋreʃɪˏo|the size of one group compared with another
essay|名詞|短文、論說文|I have to write an essay for school.|我得寫一篇學校的短文作業。|ˋɛse|a short piece of writing about one subject
scream|動詞|尖叫|Don't scream. It's only a mouse.|別尖叫，只是一隻老鼠。|skrim|to make a sudden loud cry
withdraw|動詞|提款；撤回|I need to withdraw some money.|我需要領點錢。|wɪðˋdrɔ|to take money out of a bank account
pollution|名詞|汙染|Air pollution is bad today.|今天空氣汙染很嚴重。|pəˋluʃən|dirt and harmful things in air, water, or land
disorder|名詞|失調、混亂|She has a sleep disorder.|她有睡眠障礙。|dɪsˋɔrdɚ|an illness that stops the body working normally
furniture|名詞|家具|We need some new furniture.|我們需要一些新家具。|ˋfɝnɪtʃɚ|items such as tables, chairs, beds, or closets
symbol|名詞|象徵、符號|The dove is a symbol of peace.|鴿子是和平的象徵。|ˋsɪmbəl|a thing that stands for an idea
apartment|名詞|公寓|I live in a small apartment.|我住在一間小公寓。|əˋpɑrtmənt|a set of rooms to live in, on one floor
demonstration|名詞|示範；示威|The chef gave a cooking demonstration.|主廚做了烹飪示範。|ˏdɛmənˋstreʃən|the act of showing how to do something
analyst|名詞|分析師|She works as a data analyst.|她是資料分析師。|ˋænəlɪst|someone who is skilled at studying the details of data
platform|名詞|月台；平台|The train leaves from platform two.|火車從第二月台出發。|ˋplætˏfɔrm|the place where you get on a train
steel|名詞|鋼|The bridge is made of steel.|這座橋是鋼造的。|stil|a very strong metal made mostly of iron
cake|名詞|蛋糕|I made a birthday cake for you.|我為你做了生日蛋糕。|kek|a sweet, soft baked food
transform|動詞|徹底改變|A coat of paint can transform a room.|刷上油漆能讓房間煥然一新。|trænsˋfɔrm|to change the shape of something completely
wound|名詞|傷口|Keep the wound clean and dry.|保持傷口乾淨和乾燥。|wund|a cut or hole in the skin
restriction|名詞|限制|There are age restrictions for this ride.|這項遊樂設施有年齡限制。|rɪˋstrɪkʃən|a rule or law that limits what people can do
foundation|名詞|基礎；基金會|Trust is the foundation of a good marriage.|信任是美滿婚姻的基礎。|faʊnˋdeʃən|the base that something is built on
designer|名詞|設計師|She is a fashion designer.|她是服裝設計師。|dɪˋzaɪnɚ|someone who creates plans to make something
strain|名詞|壓力、拉傷|Too much screen time puts strain on your eyes.|螢幕看太久會讓眼睛疲勞。|stren|too much pressure on a person or part of the body
innovation|名詞|創新|The company is known for innovation.|這家公司以創新聞名。|ˏɪnəˋveʃən|the use of new ideas or methods
album|名詞|專輯；相簿|Their new album comes out today.|他們的新專輯今天發行。|ˋælbəm|a collection of songs sold together
singer|名詞|歌手|She is my favorite singer.|她是我最喜歡的歌手。|ˋsɪŋɚ|a person who sings, often as a profession
trail|名詞|小徑、步道|This hiking trail is easy.|這條健行步道很好走。|trel|a path through the countryside
trap|名詞|陷阱；（動詞）困住|It could be a trap.|這可能是陷阱。|træp|a trick to catch someone; a device to catch animals
loose|形容詞|寬鬆的、鬆的|I like loose clothes.|我喜歡寬鬆的衣服。|lus|not tight
extension|名詞|延長；分機|Can I get an extension on the deadline?|截止日期可以延長嗎？|ɪkˋstɛnʃən|extra time allowed to complete something
wealth|名詞|財富|Health is more important than wealth.|健康比財富更重要。|wɛlθ|a large amount of money and possessions
gradually|副詞|逐漸地|The weather is gradually getting warmer.|天氣逐漸變暖。|ˋgrædʒuəlɪ|slowly, over a period of time
tank|名詞|水槽、油箱；坦克|The gas tank is almost empty.|油箱快空了。|tæŋk|a container for holding liquid or gas
evil|形容詞|邪惡的|The evil king was finally defeated.|邪惡的國王終於被打敗了。|ˋivəl|morally bad; causing harm to someone
remarkable|形容詞|非凡的|She has a remarkable memory.|她的記憶力非凡。|rɪˋmɑrkəbəl|unusual and very good
tune|名詞|曲調|I know this tune, but not the words.|我知道這首曲子，但不知道歌詞。|tun|a group of musical notes that make a song
grass|名詞|草|Please keep off the grass.|請勿踐踏草地。|græs|plants with narrow green leaves, grown on lawns
invitation|名詞|邀請|Thank you for the invitation.|謝謝你的邀請。|ˏɪnvɪˋteʃən|a request to come to an event
transition|名詞|轉變、過渡|The transition to a new school was hard.|轉到新學校的過程很辛苦。|trænˋzɪʃən|a gradual change from one condition to another
frighten|動詞|使害怕|Loud noises frighten my dog.|巨大的聲響會嚇到我的狗。|ˋfraɪtən|to make someone afraid or nervous
bid|動詞|出價；（名詞）出價|I will bid fifty dollars for the lamp.|我要出價五十美元買那盞燈。|bɪd|to offer a price for something
breed|名詞|品種；（動詞）繁殖|What breed is your dog?|你的狗是什麼品種？|brid|a type of dog or other animal
extraordinary|形容詞|非凡的、驚人的|What an extraordinary story!|多麼不可思議的故事！|ɪkˋstrɔrdəˏnɛrɪ|beyond what is ordinary; very unusual; remarkable
brilliant|形容詞|極聰明的、出色的|That's a brilliant idea.|那真是絕妙的主意。|ˋbrɪljənt|very clever; excellent
adviser|名詞|顧問|Talk to a financial adviser first.|先跟理財顧問談談。|ədˋvaɪzɚ|an expert who gives advice
stem|名詞|莖|Cut the stems before you put them in water.|插進水裡前先修剪花莖。|stɛm|the long, thin part of a plant that holds the flower
reverse|動詞|反轉、倒車|Be careful when you reverse the car.|倒車時要小心。|rɪˋvɝs|to drive a car backward
mode|名詞|模式|Please put your phone in silent mode.|請把手機調成靜音模式。|mod|a way in which a machine works
mirror|名詞|鏡子|Look at yourself in the mirror.|照照鏡子看看自己。|ˋmɪrɚ|a thing with a glass surface used to look at yourself
awful|形容詞|糟糕的|The weather was awful.|天氣糟透了。|ˋɔfəl|very bad; horrible; terrible
pose|動詞|擺姿勢；造成（問題）|Let's pose for a photo.|我們擺個姿勢拍照吧。|poz|to sit or stand still for a photo
adjust|動詞|調整、適應|You can adjust the height of the chair.|你可以調整椅子的高度。|əˋdʒʌst|to change something a little to make it better
creative|形容詞|有創意的|She is very creative.|她很有創意。|krɪˋetɪv|good at making new things and having ideas
nowadays|副詞|現今|Nowadays, everyone has a phone.|現在人人都有手機。|ˋnaʊəˏdez|at the present time; now
poem|名詞|詩|He wrote a poem for his wife.|他為妻子寫了一首詩。|ˋpoɪm|a piece of writing in short lines, often with rhyme
agricultural|形容詞|農業的|This is an agricultural region.|這裡是農業區。|ˏægrəˋkʌltʃərəl|concerning farming
competitor|名詞|競爭對手|Our competitor has lower prices.|我們競爭對手的價格比較低。|kəmˋpɛtətɚ|a person or company that competes with another
alcohol|名詞|酒精、酒|I don't drink alcohol.|我不喝酒。|ˋælkəˏhɔl|drinks such as wine, whiskey, beer
festival|名詞|節慶|The Moon Festival is in autumn.|中秋節在秋天。|ˋfɛstəvəl|a day or time when people celebrate something
vegetable|名詞|蔬菜|My favorite vegetable is broccoli.|我最喜歡的蔬菜是花椰菜。|ˋvɛdʒətəbəl|a plant that is raised and eaten as food
van|名詞|廂型車|They rented a van for the trip.|他們租了廂型車去旅行。|væn|a vehicle with a covered space for goods or people
confident|形容詞|有自信的|I'm confident that we will win.|我有信心我們會贏。|ˋkɑnfədənt|feeling that you can do well at something
planet|名詞|行星|Earth is our planet.|地球是我們的星球。|ˋplænɪt|a large, round body that moves around a star
curve|名詞|曲線、彎道|Slow down before the curve.|過彎前要減速。|kɝv|a line or road that bends
knee|名詞|膝蓋|I hurt my knee yesterday.|我昨天傷到膝蓋。|ni|the middle part of your leg that bends
overcome|動詞|克服|I want to overcome my fear of water.|我想克服對水的恐懼。|ˏovɚˋkʌm|to succeed in controlling a problem or fear
web|名詞|網路；蜘蛛網|I found the answer on the web.|我在網路上找到答案。|wɛb|(the web) all the websites on the internet
depth|名詞|深度|What is the depth of the pool?|泳池有多深？|dɛpθ|how deep something is
entrance|名詞|入口|I'll meet you at the main entrance.|我在大門口跟你碰面。|ˋɛntrəns|a way into a place
log|名詞|原木；紀錄；（log in）登入|Put another log on the fire.|再放一根木柴到火裡。|lɔg|a thick piece of wood cut from a tree
giant|形容詞|巨大的；（名詞）巨人|We saw a giant turtle.|我們看到一隻巨大的海龜。|ˋdʒaɪənt|extremely big, or much bigger than other things
god|名詞|神|People prayed to the god of the sea.|人們向海神祈禱。|gɑd|a being with special powers that people pray to
portion|名詞|一份、部分|The portions here are huge.|這裡的份量很大。|ˋpɔrʃən|the amount of food served to one person
substance|名詞|物質|This is a dangerous substance.|這是危險物質。|ˋsʌbstəns|a particular type of material
extensive|形容詞|廣泛的|He has extensive experience in teaching.|他有豐富的教學經驗。|ɪkˋstɛnsɪv|large in amount or area
interpret|動詞|解讀；口譯|How do you interpret this dream?|你怎麼解讀這個夢？|ɪnˋtɝprɪt|to explain the meaning of something
independence|名詞|獨立|Teenagers want more independence.|青少年想要更獨立。|ˏɪndɪˋpɛndəns|the freedom to make your own decisions
sugar|名詞|糖|Do you want sugar in your coffee?|你的咖啡要加糖嗎？|ˋʃʊgɚ|a sweet substance used in food and drinks
inner|形容詞|內部的、內心的|Reading gives me inner peace.|閱讀讓我內心平靜。|ˋɪnɚ|inside; in your mind or feelings
harm|名詞|傷害；（動詞）傷害|A little chocolate does no harm.|吃一點巧克力沒關係。|hɑrm|damage or injury
consult|動詞|諮詢|Consult your doctor before you take this.|服用前請先諮詢醫生。|kənˋsʌlt|to ask an expert for advice
pink|形容詞|粉紅色的|She painted her room pink.|她把房間漆成粉紅色。|pɪŋk|pale red color
shadow|名詞|影子|The dog is chasing its shadow.|狗在追自己的影子。|ˋʃædo|a dark shape made when something blocks the light
strip|名詞|長條、帶狀物|Cut the paper into strips.|把紙剪成長條。|strɪp|a long, narrow piece of something
smooth|形容詞|光滑的、順利的|The flight was very smooth.|這趟飛行很平穩。|smuð|without problems or bumps; not rough
intervention|名詞|介入、干預|Early intervention can help children learn.|早期介入能幫助孩子學習。|ˏɪntɚˋvɛnʃən|the act of stepping in to improve a situation
impress|動詞|使印象深刻|He wants to impress his boss.|他想讓主管刮目相看。|ɪmˋprɛs|to make someone admire you
exam|名詞|考試|I have an exam next week.|我下週有考試。|ɪgˋzæm|a test of what you know
vice|形容詞|副的；（名詞）惡習|She is the vice president of the company.|她是公司的副總裁。|vaɪs|next in rank below the top person
radical|形容詞|徹底的、激進的|We need a radical change.|我們需要徹底的改變。|ˋrædɪkəl|very big and complete (of a change)
similarly|副詞|同樣地|The two sisters dress similarly.|那對姊妹穿著相似。|ˋsɪməlɚlɪ|in almost the same way
behave|動詞|表現、守規矩|Please behave yourself.|請守規矩。|bɪˋhev|to act in a polite, correct way
loud|形容詞|大聲的|The music is too loud.|音樂太大聲了。|laʊd|making a lot of noise
dimension|名詞|尺寸；面向|What are the dimensions of the room?|房間的尺寸是多少？|dɪˋmɛnʃən|the length, width, or height of something
subsequent|形容詞|隨後的|Subsequent tests were much easier.|後來的考試簡單多了。|ˋsʌbsəkwənt|happening after
infection|名詞|感染|He has an ear infection.|他耳朵感染發炎。|ɪnˋfɛkʃən|an illness caused by germs
jacket|名詞|夾克|Take a jacket with you.|帶件夾克去。|ˋdʒækɪt|a short, light coat
efficiency|名詞|效率|We need to improve our efficiency.|我們需要提升效率。|ɪˋfɪʃənsɪ|the ability to work well without waste
dirty|形容詞|髒的|Your shoes are dirty.|你的鞋子很髒。|ˋdɝtɪ|not clean
statistic|名詞|統計數字|This statistic surprised me.|這個統計數字讓我很驚訝。|stəˋtɪstɪk|a number that represents a piece of information
regularly|副詞|定期地|You should see a dentist regularly.|你應該定期看牙醫。|ˋrɛgjəlɚlɪ|at the usual time each day, week, or month
resort|名詞|度假村|We stayed at a beach resort.|我們住在海灘度假村。|rɪˋzɔrt|a place where people go on holiday
iron|名詞|鐵；熨斗|The gate is made of iron.|這扇大門是鐵做的。|ˋaɪɚn|a hard metal used to make steel
broadcast|動詞|播送；（名詞）廣播節目|They will broadcast the game live.|他們會現場轉播這場比賽。|ˋbrɔdˏkæst|to send out a program on radio or television
membership|名詞|會員資格|My gym membership ends in June.|我的健身房會員六月到期。|ˋmɛmbɚˏʃɪp|the state of being a member of a club
bread|名詞|麵包|I bought some fresh bread.|我買了一些新鮮麵包。|brɛd|a baked food made from flour and water
blind|形容詞|失明的|Guide dogs help blind people.|導盲犬幫助視障者。|blaɪnd|not able to see
pure|形容詞|純粹的|This sweater is pure wool.|這件毛衣是純羊毛的。|pjʊr|not mixed with anything else
bloody|形容詞|流血的|He had a bloody nose.|他流鼻血了。|ˋblʌdɪ|covered with blood
ally|名詞|盟友|She is my closest ally at work.|她是我在工作上最親近的盟友。|ˋælaɪ|someone who supports, helps, or defends you
quantity|名詞|數量|Choose the size and quantity.|請選擇尺寸和數量。|ˋkwɑntətɪ|the amount or number of something
bend|動詞|彎曲|Bend your knees when you lift a box.|搬箱子時要彎膝蓋。|bɛnd|to make something not straight; make into a curve
mature|形容詞|成熟的|He is very mature for his age.|以他的年紀來說，他很成熟。|məˋtʃʊr|behaving like a sensible adult
briefly|副詞|簡短地|Let me briefly explain the plan.|讓我簡短說明這個計畫。|ˋbriflɪ|in a few words; for a short time
alarm|名詞|鬧鐘；警報|I didn't hear my alarm this morning.|我今天早上沒聽到鬧鐘。|əˋlɑrm|a sound that wakes or warns people
disturb|動詞|打擾|Please do not disturb.|請勿打擾。|dɪˋstɝb|to stop someone from working or sleeping
sustain|動詞|維持|It is hard to sustain this speed.|這個速度很難維持。|səˋsten|to maintain, lengthen or continue to do something
flood|名詞|水災|The flood damaged many homes.|水災損壞了許多房屋。|flʌd|a large amount of water covering dry land
poverty|名詞|貧窮|Many families live in poverty.|許多家庭生活貧困。|ˋpɑvɚtɪ|the state of being poor
crazy|形容詞|瘋狂的|That's a crazy idea.|那是個瘋狂的主意。|ˋkrezɪ|not sensible; very strange
cite|動詞|引用、舉出|Please cite your sources.|請註明資料來源。|saɪt|to name the book or person your facts came from
newly|副詞|新近|This is a newly opened store.|這是一家新開的店。|ˋnulɪ|very recently; just done or made
parallel|形容詞|平行的|The road is parallel to the river.|這條路和河流平行。|ˋpærəˏlɛl|always the same distance apart
gender|名詞|性別|The job is open to any gender.|這份工作不限性別。|ˋdʒɛndɚ|the state of being male or female
sponsor|名詞|贊助者；（動詞）贊助|The event has a new sponsor.|這個活動有了新的贊助商。|ˋspɑnsɚ|a person or company that pays for an event
boot|名詞|靴子|I need a pair of winter boots.|我需要一雙冬天的靴子。|but|a shoe that covers your foot and lower leg
accurate|形容詞|準確的|Is this clock accurate?|這個時鐘準嗎？|ˋækjərɪt|correct, with no mistakes
dealer|名詞|經銷商|I bought it from a car dealer.|我是跟汽車經銷商買的。|ˋdilɚ|a person who buys and sells a certain thing
button|名詞|按鈕；鈕扣|Press the red button.|按下紅色按鈕。|ˋbʌtən|a small thing you press to make a machine work
burden|名詞|負擔|I don't want to be a burden to you.|我不想成為你的負擔。|ˋbɝdən|something that causes worry, difficulty, or hard work
desert|名詞|沙漠|It is cold in the desert at night.|沙漠晚上很冷。|ˋdɛzɚt|a dry area of land with few plants
mate|名詞|同伴、朋友|He is a mate from school.|他是我學校的朋友。|met|a friend
occasionally|副詞|偶爾|I occasionally work from home.|我偶爾在家工作。|əˋkeʒənəlɪ|sometimes, but not often
shareholder|名詞|股東|The shareholders voted on the plan.|股東對計畫進行了表決。|ˋʃɛrˏholdɚ|a person who owns part of a company
bowl|名詞|碗|I ate a bowl of noodles.|我吃了一碗麵。|bol|a round, deep dish for rice or soup
discovery|名詞|發現|It was an important discovery.|那是個重要的發現。|dɪˋskʌvərɪ|the act of finding something for the first time
resistance|名詞|抵抗、阻力|The plan met strong resistance.|這項計畫遭到強烈反對。|rɪˋzɪstəns|the act of fighting against something new
bath|名詞|泡澡|I take a hot bath every night.|我每晚泡熱水澡。|bæθ|the act of washing your body in a tub of water
frequency|名詞|頻率|The frequency of buses is lower on Sundays.|星期日的公車班次較少。|ˋfrikwənsɪ|how often something happens
criticize|動詞|批評|Don't criticize him in front of others.|不要在別人面前批評他。|ˋkrɪtɪˏsaɪz|to say that someone or something is bad
tap|名詞|水龍頭；（動詞）輕敲|Please turn off the tap.|請關水龍頭。|tæp|a thing you turn to let water out
philosophy|名詞|哲學|He studied philosophy in college.|他大學讀哲學。|fəˋlɑsəfɪ|the study of ideas about life and knowledge
lip|名詞|嘴唇|I bit my lip by accident.|我不小心咬到嘴唇。|lɪp|one of the two soft edges of the mouth
attribute|動詞|歸因於（attribute to）|She attributes her success to hard work.|她把成功歸因於努力。|əˋtrɪbjut|to say that something is caused by something else
apologize|動詞|道歉|I want to apologize for being late.|我想為遲到道歉。|əˋpɑləˏdʒaɪz|to say sorry for something you did
approval|名詞|批准、認可|We need the manager's approval.|我們需要經理的批准。|əˋpruvəl|official permission; the act of agreeing
grab|動詞|抓取；隨便吃點|Let's grab some lunch.|我們去吃點午餐吧。|græb|to take or get something quickly
entitle|動詞|使有資格|This card entitles you to a discount.|這張卡讓你享有折扣。|ɪnˋtaɪtəl|to give the right to do or have something to someone
lend|動詞|借出|Can you lend me some money?|你可以借我一些錢嗎？|lɛnd|to let someone use something for a time
involvement|名詞|參與|Thank you for your involvement in the project.|謝謝你參與這個專案。|ɪnˋvɑlvmənt|the act of taking part in something
exposure|名詞|接觸、暴露|Avoid too much exposure to the sun.|避免曝曬過多陽光。|ɪkˋspoʒɚ|the state of being in contact with something
conventional|形容詞|傳統的、慣例的|He chose a conventional wedding.|他選擇了傳統的婚禮。|kənˋvɛnʃənəl|normal and traditional
digital|形容詞|數位的|I prefer digital books.|我比較喜歡電子書。|ˋdɪdʒətəl|using electronic signals or computers
translate|動詞|翻譯|Can you translate this into English?|你可以把這個翻成英文嗎？|trænsˋlet|to change words from one language into another
edit|動詞|編輯|I need to edit this video.|我需要剪輯這部影片。|ˋɛdɪt|to correct or change a text or video
formation|名詞|形成|We studied the formation of clouds.|我們學了雲的形成。|fɔrˋmeʃən|the process by which something is made
deposit|名詞|訂金；存款|You need to pay a deposit first.|你需要先付訂金。|dɪˋpɑzɪt|money you pay first to show you will buy
pleasant|形容詞|愉快的|We had a pleasant evening.|我們度過了愉快的夜晚。|ˋplɛzənt|causing a good feeling
overseas|副詞|在海外|My son is studying overseas.|我兒子在國外讀書。|ˏovɚˋsiz|in or to a country across the sea
advocate|動詞|提倡|They advocate for animal rights.|他們提倡動物權利。|ˋædvəˏket|to speak in public in support of something
establishment|名詞|建立；機構|The establishment of the school took two years.|創立這所學校花了兩年。|ɪˋstæblɪʃmənt|the act of starting an organization
summary|名詞|摘要|Please write a short summary.|請寫一份簡短的摘要。|ˋsʌmərɪ|a short text that gives the main points
rough|形容詞|粗糙的；粗略的|This is just a rough idea.|這只是粗略的想法。|rʌf|not exact; not smooth
pen|名詞|筆|Can I borrow a pen?|可以借我一枝筆嗎？|pɛn|something you write with that uses ink
recovery|名詞|康復、恢復|We wish you a quick recovery.|祝你早日康復。|rɪˋkʌvərɪ|the process of getting well again
seal|動詞|密封；（名詞）海豹|Seal the bag to keep it fresh.|把袋子封好以保持新鮮。|sil|to close something so air or water cannot get in
tube|名詞|管子、軟管|I need a new tube of toothpaste.|我需要一條新牙膏。|tub|a long, soft container that you squeeze
tower|名詞|塔|You can see the tower from here.|從這裡可以看到那座塔。|ˋtaʊɚ|a tall, narrow building
characterize|動詞|以…為特徵、描述|How would you characterize your boss?|你會怎麼形容你的主管？|ˋkærɪktəˏraɪz|to describe what someone or something is like
specify|動詞|具體說明|Please specify the size and color.|請註明尺寸和顏色。|ˋspɛsəˏfaɪ|to state, name, or mention exactly and clearly
exact|形容詞|確切的|What is the exact time?|確切的時間是幾點？|ɪgˋzækt|completely correct; accurate; specific
spin|動詞|旋轉|Spin the wheel to win a prize.|轉動輪盤贏獎品。|spɪn|to turn around repeatedly
operator|名詞|操作員；接線員|The operator put me through to the hotel.|接線員幫我接通了飯店。|ˋɑpəˏretɚ|someone who uses and controls something, usually equipment
infant|名詞|嬰兒|The infant is only two weeks old.|這名嬰兒才兩週大。|ˋɪnfənt|a baby
dig|動詞|挖|The dog likes to dig holes.|這隻狗喜歡挖洞。|dɪg|to make a hole in the ground
drag|動詞|拖|You can drag the file to this folder.|你可以把檔案拖到這個資料夾。|dræg|to pull something along
mount|動詞|安裝、固定；騎上|We want to mount the TV on the wall.|我們想把電視掛在牆上。|maʊnt|to fix something to a wall or support
wrap|動詞|包、裹|Can you wrap this as a gift?|可以幫我包裝成禮物嗎？|ræp|to cover something with paper or cloth
anticipate|動詞|預期|We don't anticipate any problems.|我們預期不會有任何問題。|ænˋtɪsəˏpet|to expect something to happen
dependent|形容詞|依賴的|I am too dependent on my phone.|我太依賴手機了。|dɪˋpɛndənt|needing someone or something in order to live
specialize|動詞|專門從事|This shop specializes in cheese.|這家店專賣起司。|ˋspɛʃəˏlaɪz|to give most of your attention to one subject
angle|名詞|角度|Take the photo from this angle.|從這個角度拍照。|ˋæŋgəl|the direction from which you look at something
chicken|名詞|雞肉、雞|I'd like the chicken, please.|我要點雞肉。|ˋtʃɪkən|a bird kept for its eggs and meat
anxiety|名詞|焦慮|Deep breathing can reduce anxiety.|深呼吸可以減輕焦慮。|æŋˋzaɪətɪ|fear about what might happen; worry
virus|名詞|病毒|My computer has a virus.|我的電腦中毒了。|ˋvaɪrəs|a very small thing that causes disease or harm
precisely|副詞|精確地、正好|The show starts at precisely eight.|表演八點整開始。|prɪˋsaɪslɪ|exactly
rival|名詞|對手|The two companies are rivals.|這兩家公司是競爭對手。|ˋraɪvəl|a person or group that competes with another
offense|名詞|冒犯；違法行為|No offense, but I don't like it.|無意冒犯，但我不喜歡。|əˋfɛns|the act of upsetting or insulting someone
detect|動詞|察覺、偵測|The machine can detect metal.|這台機器能偵測金屬。|dɪˋtɛkt|to find something that is hard to see
teenager|名詞|青少年|My daughter is a teenager now.|我女兒現在是青少年了。|ˋtinˏedʒɚ|a person between 13 and 19 years old
admire|動詞|欽佩、欣賞|I admire your courage.|我佩服你的勇氣。|ədˋmaɪr|to feel respect or wonder toward someone
moderate|形容詞|適度的、中等的|Moderate exercise is good for you.|適度運動對你有好處。|ˋmɑdərɪt|average in size or amount
surgery|名詞|外科手術|She needs surgery on her knee.|她的膝蓋需要動手術。|ˋsɝdʒərɪ|medical treatment in which a doctor cuts into a body
musician|名詞|音樂家|He is a talented musician.|他是有才華的音樂家。|mjuˋzɪʃən|a person who writes, sings, or plays music, as a job
significance|名詞|重要性、意義|What is the significance of this date?|這個日期有什麼意義？|sɪgˋnɪfɪkəns|the importance or meaning of something
shower|名詞|淋浴；陣雨|I'm going to take a shower.|我要去沖澡。|ˋʃaʊɚ|the act of washing while standing under water
illegal|形容詞|非法的|It is illegal to park here.|在這裡停車是違法的。|ɪˋligəl|not allowed by the laws or rules
charity|名詞|慈善機構|I gave my old clothes to charity.|我把舊衣服捐給慈善機構。|ˋtʃærətɪ|an organization that helps people in need
universal|形容詞|普遍的|Music is a universal language.|音樂是共通的語言。|ˏjunəˋvɝsəl|shared or understood by everyone
cigarette|名詞|香菸|He smokes ten cigarettes a day.|他一天抽十根菸。|ˏsɪgəˋrɛt|a small paper tube filled with tobacco
constitute|動詞|構成|Women constitute half of the staff.|女性占員工的一半。|ˋkɑnstəˏtut|to be a part of a whole; to make up
adequate|形容詞|足夠的|Is the parking adequate for fifty cars?|停車位夠停五十台車嗎？|ˋædəkwɪt|enough for what is needed
consultant|名詞|顧問|We hired a consultant to help us.|我們請了一位顧問來幫忙。|kənˋsʌltənt|an expert who gives (paid) advice
historian|名詞|歷史學家|The historian wrote about old Taipei.|那位歷史學家寫了關於老台北的書。|hɪˋstɔrɪən|someone who studies or writes about the course of history
cousin|名詞|表（堂）兄弟姊妹|My cousin is getting married.|我表妹要結婚了。|ˋkʌzən|a child of your uncle or aunt
visual|形容詞|視覺的|I am a visual learner.|我是視覺型的學習者。|ˋvɪʒuəl|about seeing or things you see
stupid|形容詞|愚蠢的|I made a stupid mistake.|我犯了愚蠢的錯誤。|ˋstupɪd|not clever; not sensible
keen|形容詞|熱衷的、渴望的|She is keen to learn English.|她很想學英文。|kin|very interested and wanting to do something
ethnic|形容詞|種族的、民族的|The city has many ethnic groups.|這個城市有許多族群。|ˋɛθnɪk|connected with people who share a cultural tradition
twin|名詞|雙胞胎之一|I have a twin sister.|我有個雙胞胎姊姊。|twɪn|one of two children born together to one mother
clinical|形容詞|臨床的|The drug is in clinical trials.|這種藥正在做臨床試驗。|ˋklɪnɪkəl|about testing or treating real patients
eastern|形容詞|東方的、東部的|They live in eastern Taiwan.|他們住在台灣東部。|ˋistɚn|in or from the east
forecast|名詞|預報、預測|Did you check the weather forecast?|你有看天氣預報嗎？|ˋfɔrˏkæst|a statement about what will happen, as with weather
segment|名詞|部分、片段|This segment of the road is closed.|這段路封閉了。|ˋsɛgmənt|one part of something
custom|名詞|習俗；（customs）海關|This is an old local custom.|這是當地的古老習俗。|ˋkʌstəm|something that a group of people usually does
adapt|動詞|適應|It takes time to adapt to a new place.|適應新地方需要時間。|əˋdæpt|to change your ways to fit a new situation
sand|名詞|沙|There is sand in my shoes.|我的鞋子裡有沙子。|sænd|very small grains of rock found on beaches
cap|名詞|鴨舌帽；蓋子|He wore a baseball cap.|他戴了一頂棒球帽。|kæp|a soft hat with a flat part at the front
prompt|形容詞|迅速的；（動詞）促使|Thank you for your prompt reply.|謝謝你迅速回覆。|prɑmpt|done quickly, without delay
charm|名詞|魅力|The old town has a lot of charm.|這座老城很有魅力。|tʃɑrm|a quality that makes people like something
react|動詞|反應|How did she react to the news?|她對這個消息有什麼反應？|rɪˋækt|to act or feel in a certain way because of something
lecture|名詞|講課、演講|The lecture lasted two hours.|這堂課上了兩小時。|ˋlɛktʃɚ|a long talk that teaches a subject
venture|名詞|（有風險的）事業|This is our first business venture.|這是我們第一次創業。|ˋvɛntʃɚ|a new business with some risk
compound|名詞|化合物、複合物|Water is a simple compound.|水是一種簡單的化合物。|ˋkɑmpaʊnd|a substance made of two or more elements
rescue|動詞|救援|Firefighters rescued the cat.|消防員救了那隻貓。|ˋrɛskju|to save something from danger or harm
mess|名詞|一團亂|Sorry about the mess.|抱歉這裡很亂。|mɛs|a dirty or untidy area
preference|名詞|偏好|Do you have a seat preference?|你有偏好的座位嗎？|ˋprɛfərəns|something you like more than another thing
comprehensive|形容詞|全面的|This is a comprehensive guide to Japan.|這是一本完整的日本旅遊指南。|ˏkɑmprɪˋhɛnsɪv|including most or all things
incentive|名詞|動機、獎勵|The bonus is a good incentive.|獎金是很好的激勵。|ɪnˋsɛntɪv|something that makes a person want to work hard
league|名詞|聯盟|They are the best team in the league.|他們是聯盟中最強的隊伍。|lig|a group of sports teams that play each other
dialog|名詞|對話|A dialog box appeared on the screen.|螢幕上出現了對話框。|ˋdaɪəˏlɔg|a talk between people; a message box on a screen
cream|名詞|鮮奶油；乳霜|I like cream in my coffee.|我喜歡在咖啡裡加鮮奶油。|krim|the thick, rich part of milk
rapid|形容詞|快速的|There was a rapid rise in prices.|物價快速上漲。|ˋræpɪd|happening very quickly
cancel|動詞|取消|I need to cancel my appointment.|我需要取消預約。|ˋkænsəl|to stop a planned event from happening
regret|動詞|後悔；（名詞）遺憾|You won't regret it.|你不會後悔的。|rɪˋgrɛt|to be sorry about something
dismiss|動詞|不予理會；解散|Don't dismiss the idea so quickly.|別那麼快否定這個想法。|dɪˋsmɪs|to decide that something is not worth thinking about
margin|名詞|頁邊空白；差距|She wrote notes in the margin.|她在頁邊空白處寫筆記。|ˋmɑrdʒɪn|the empty space at the edge of a page
beneath|介系詞|在…下方|The box is beneath the stairs.|箱子在樓梯下方。|bɪˋniθ|under
opponent|名詞|對手|My opponent was much taller than me.|我的對手比我高很多。|əˋponənt|a person you compete against
resist|動詞|抗拒、忍住|I can't resist chocolate.|我抗拒不了巧克力。|rɪˋzɪst|to stop yourself from doing what you want
capability|名詞|能力|This task is beyond my capability.|這項任務超出我的能力。|ˏkepəˋbɪlətɪ|the ability to do something
absolute|形容詞|絕對的|The trip was an absolute disaster.|那趟旅行根本是場災難。|ˋæbsəˏlut|complete; total
correspond|動詞|相符、對應|The number should correspond to your seat.|這個號碼應該和你的座位相符。|ˏkɔrəˋspɑnd|to match or be the same as something
stroke|名詞|中風；筆劃|My grandfather had a stroke last year.|我爺爺去年中風了。|strok|a sudden illness in the brain that can stop movement
dare|動詞|敢|I don't dare tell her the truth.|我不敢告訴她真相。|dɛr|to have enough courage to do something
barrier|名詞|障礙|Language can be a barrier.|語言可能是一種障礙。|ˋbærɪɚ|something that stops people from doing things
rid|動詞|擺脫（get rid of）|I need to get rid of these old clothes.|我需要清掉這些舊衣服。|rɪd|(get rid of) to throw away or remove something
divorce|名詞|離婚|They are getting a divorce.|他們要離婚了。|dɪˋvɔrs|the legal ending of a marriage
ruin|動詞|毀掉|The rain ruined our picnic.|雨毀了我們的野餐。|ˋruɪn|to spoil something completely
bury|動詞|埋葬、埋|The dog wants to bury its bone.|狗想把骨頭埋起來。|ˋbɛrɪ|to put something into the ground and cover it
counsel|名詞|忠告、勸告|He gave me wise counsel.|他給了我明智的忠告。|ˋkaʊnsəl|advice, especially from a wise person
tendency|名詞|傾向|He has a tendency to talk too much.|他有話太多的傾向。|ˋtɛndənsɪ|the way someone often behaves
frequent|形容詞|頻繁的|She is a frequent visitor to the library.|她是圖書館的常客。|ˋfrikwənt|happening often
motor|名詞|馬達|The fan has a quiet motor.|這台電風扇的馬達很安靜。|ˋmotɚ|the part of a machine that makes it move
survival|名詞|生存|Food and water are necessary for survival.|食物和水是生存必需的。|sɚˋvaɪvəl|the state of staying alive
counter|名詞|櫃台；流理台|Please pay at the counter.|請到櫃台付款。|ˋkaʊntɚ|the long, flat surface where you pay in a shop
possess|動詞|擁有|He possesses great musical talent.|他擁有出色的音樂才華。|pəˋzɛs|to have or own something
permission|名詞|許可|You need permission to enter this room.|進入這個房間需要許可。|pɚˋmɪʃən|the act of letting someone do something
valley|名詞|山谷|The village is in a green valley.|村莊位於綠色的山谷裡。|ˋvælɪ|a low area between hills or mountains
float|動詞|漂浮|Wood floats on water.|木頭會浮在水上。|flot|to stay on the surface of a liquid and not sink
mad|形容詞|生氣的；瘋狂的|Are you mad at me?|你在生我的氣嗎？|mæd|very angry
greatly|副詞|非常、大大地|Your help is greatly appreciated.|非常感謝您的幫忙。|ˋgretlɪ|very much
visible|形容詞|看得見的|The moon is visible tonight.|今晚看得到月亮。|ˋvɪzəbəl|able to be seen
electric|形容詞|電動的|He bought an electric car.|他買了一輛電動車。|ɪˋlɛktrɪk|using electricity
impressive|形容詞|令人印象深刻的|Your progress is impressive.|你的進步令人刮目相看。|ɪmˋprɛsɪv|making people feel admiration
evolution|名詞|演化、發展|The book explains the evolution of language.|這本書解釋語言的演變。|ˏɛvəˋluʃən|the slow, steady change or development
awareness|名詞|意識、認識|We need more awareness of this problem.|大家需要更了解這個問題。|əˋwɛrnɪs|knowledge that something exists
violent|形容詞|暴力的、猛烈的|The movie is too violent for children.|這部電影對孩子來說太暴力了。|ˋvaɪələnt|done with force; likely to cause physical damage
slave|名詞|奴隸|Don't be a slave to your phone.|不要當手機的奴隸。|slev|someone who is legally owned by another person
wealthy|形容詞|富有的|She comes from a wealthy family.|她來自富裕的家庭。|ˋwɛlθɪ|having a lot of money
architecture|名詞|建築（學）|I love the architecture of this city.|我喜歡這座城市的建築。|ˋɑrkəˏtɛktʃɚ|the design and style of buildings
acceptable|形容詞|可接受的|Is this answer acceptable?|這個答案可以接受嗎？|əkˋsɛptəbəl|satisfactory; good enough
journal|名詞|日記；期刊|I write in my journal every night.|我每晚寫日記。|ˋdʒɝnəl|a book in which you write about your day
coal|名詞|煤炭|The old train runs on coal.|這輛老火車燒煤炭行駛。|kol|a hard, black substance burned as fuel
measurement|名詞|測量、尺寸|I took the measurements of the room.|我量了房間的尺寸。|ˋmɛʒɚmənt|the size or length of something
random|形容詞|隨機的|Pick a random number.|隨便選一個數字。|ˋrændəm|chosen or done without a plan or pattern
successfully|副詞|成功地|You have successfully logged in.|您已成功登入。|səkˋsɛsfəlɪ|in a way that gets the result you want
depress|動詞|使沮喪|Rainy days depress me.|下雨天讓我心情低落。|dɪˋprɛs|to make someone feel very sad
illustration|名詞|插圖|The book has beautiful illustrations.|這本書有漂亮的插圖。|ˏɪləˋstreʃən|a picture in a book
burst|動詞|爆裂、突然…起來|The balloon burst with a loud noise.|氣球砰的一聲爆了。|bɝst|to break in a sudden and violent way
privilege|名詞|特權、榮幸|It was a privilege to work with you.|能與您共事是我的榮幸。|ˋprɪvlɪdʒ|something special that you are lucky to do
buyer|名詞|買家|We found a buyer for our house.|我們找到了房子的買主。|ˋbaɪɚ|a person who buys something
mutual|形容詞|互相的、共同的|We met through a mutual friend.|我們是透過共同的朋友認識的。|ˋmjutʃuəl|shared between two or more people
rail|名詞|鐵路；欄杆|It is cheaper to travel by rail.|搭火車旅行比較便宜。|rel|trains as a way of traveling
motivate|動詞|激勵|How do you motivate yourself to exercise?|你如何激勵自己去運動？|ˋmotəˏvet|to make someone want to do something
laboratory|名詞|實驗室|She works in a laboratory.|她在實驗室工作。|ˋlæbrəˏtɔrɪ|a place for doing research and experiments
mortgage|名詞|房貸|We pay the mortgage every month.|我們每個月繳房貸。|ˋmɔrgɪdʒ|money borrowed from a bank to buy a house
promotion|名詞|升職；促銷|Congratulations on your promotion!|恭喜你升職！|prəˋmoʃən|a move to a more important job
passion|名詞|熱情|He has a passion for cooking.|他對烹飪充滿熱情。|ˋpæʃən|a very strong liking for something
champion|名詞|冠軍|She is the world champion.|她是世界冠軍。|ˋtʃæmpɪən|the winner of a competition
fulfill|動詞|實現、履行|He worked hard to fulfill his dream.|他努力實現自己的夢想。|fʊlˋfɪl|to do what you hoped or promised to do
dust|名詞|灰塵|The shelf is covered with dust.|架子上滿是灰塵。|dʌst|dry powder that builds up on surfaces
dedicate|動詞|奉獻|She dedicated her life to teaching.|她一生奉獻給教育。|ˋdɛdəˏket|to give all your time and energy to something
roughly|副詞|大約、粗略地|It takes roughly an hour.|大約需要一小時。|ˋrʌflɪ|about; not exactly
skirt|名詞|裙子|She wore a long skirt.|她穿了一件長裙。|skɝt|a piece of women's clothing that hangs from the waist
province|名詞|省|Which province are you from?|你來自哪一省？|ˋprɑvɪns|a large area that is one part of a country
march|動詞|行進；遊行|The band marched down the street.|樂隊沿著街道行進。|mɑrtʃ|to walk with regular steps as a group
evaluation|名詞|評估|My yearly evaluation is next week.|我的年度考核在下週。|ɪˏvæljuˋeʃən|a judgment about the value or condition of something
compromise|名詞|妥協；（動詞）妥協|We finally reached a compromise.|我們終於達成妥協。|ˋkɑmprəˏmaɪz|an agreement in which each side gives up something
accomplish|動詞|完成、達成|You can accomplish a lot in one hour.|你一小時可以完成很多事。|əˋkɑmplɪʃ|to succeed in doing something
weakness|名詞|弱點|Chocolate is my weakness.|巧克力是我的弱點。|ˋwiknɪs|a thing you cannot resist; a lack of strength
announcement|名詞|宣布、公告|I have an announcement to make.|我有事情要宣布。|əˋnaʊnsmənt|something said to the public
salt|名詞|鹽|Could you pass the salt?|可以把鹽遞給我嗎？|sɔlt|a white substance used to give food taste
glance|動詞|瞥一眼|She glanced at her watch.|她瞥了一眼手錶。|glæns|to look at someone or something quickly
opera|名詞|歌劇|Have you ever been to the opera?|你看過歌劇嗎？|ˋɑpərə|a play in which the words are sung
contest|名詞|比賽|She won the singing contest.|她贏了歌唱比賽。|ˋkɑntɛst|an event in which people try to win
brush|動詞|刷；（名詞）刷子|Brush your teeth before bed.|睡前要刷牙。|brʌʃ|to clean or tidy something with a brush
embarrass|動詞|使尷尬|Please don't embarrass me.|請不要讓我難堪。|ɪmˋbærəs|to make someone feel shy or ashamed
gallery|名詞|畫廊、美術館|The gallery is free on Sundays.|美術館星期天免費。|ˋgælərɪ|a place where people look at art
genetic|形容詞|遺傳的、基因的|Eye color is genetic.|眼睛的顏色是遺傳的。|dʒəˋnɛtɪk|passed from parents to children through genes
aggressive|形容詞|有攻擊性的|That dog looks aggressive.|那隻狗看起來很兇。|əˋgrɛsɪv|ready to attack or fight
chest|名詞|胸口|I have a pain in my chest.|我胸口會痛。|tʃɛst|the front of your body between the neck and stomach
format|名詞|格式|Please send it in this format.|請用這個格式寄出。|ˋfɔrˏmæt|a form, design, or arrangement of something
literary|形容詞|文學的|He won a literary prize.|他得了文學獎。|ˋlɪtəˏrɛrɪ|about books and literature
govern|動詞|治理|It is not easy to govern a country.|治理國家並不容易。|ˋgʌvɚn|to officially control and lead an area
embrace|動詞|擁抱；欣然接受|We should embrace new ideas.|我們應該欣然接受新觀念。|ɪmˋbres|to accept something gladly; to hug
praise|動詞|稱讚；（名詞）稱讚|The teacher praised her work.|老師稱讚她的作品。|prez|to say that someone did something well
silent|形容詞|安靜的、沉默的|Please keep your phone on silent.|請將手機設為靜音。|ˋsaɪlənt|making no sound
pump|名詞|幫浦；（動詞）抽、打氣|I need a pump for my bike.|我需要腳踏車打氣筒。|pʌmp|a machine that moves air or water into something
publisher|名詞|出版社|The publisher liked her novel.|出版社喜歡她的小說。|ˋpʌblɪʃɚ|a company that makes and sells books
celebration|名詞|慶祝|We had a small birthday celebration.|我們辦了小小的生日慶祝會。|ˏsɛləˋbreʃən|a party or event for a special day
golf|名詞|高爾夫球|My father plays golf on weekends.|我爸爸週末打高爾夫球。|gɔlf|a game of hitting a small ball into holes
compensation|名詞|賠償、補償|He received compensation for his injury.|他因受傷得到賠償。|ˏkɑmpənˋseʃən|money given for an injury or loss
classical|形容詞|古典的|I listen to classical music when I work.|我工作時聽古典音樂。|ˋklæsɪkəl|(of music) serious and of an old, lasting style
weigh|動詞|秤重、重達|How much does this bag weigh?|這個包包有多重？|we|to have a certain weight; to measure weight
versus|介系詞|對、相較於|It's our team versus yours tonight.|今晚是我們隊對上你們隊。|ˋvɝsəs|against, as in a game
deficit|名詞|赤字、不足|The country has a large trade deficit.|這個國家有巨額貿易赤字。|ˋdɛfəsɪt|an amount that is less than needed
modify|動詞|修改|You can modify your order online.|你可以在網路上修改訂單。|ˋmɑdəˏfaɪ|to make small changes to something
flash|動詞|閃爍；（名詞）閃光|A light flashed in the dark.|黑暗中有道光閃了一下。|flæʃ|to shine suddenly for a short time
friendship|名詞|友誼|Our friendship means a lot to me.|我們的友誼對我很重要。|ˋfrɛndʃɪp|the relationship between friends
profession|名詞|職業|Teaching is a respected profession.|教書是受人敬重的職業。|prəˋfɛʃən|a job requiring special education or skills
literally|副詞|照字面；真的|I literally ran all the way here.|我真的是一路跑過來的。|ˋlɪtərəlɪ|in the exact meaning of the words
equation|名詞|方程式|Can you solve this equation?|你會解這個方程式嗎？|ɪˋkweʒən|a math statement that two things are equal
gesture|名詞|手勢；表示|Sending flowers was a kind gesture.|送花是很貼心的舉動。|ˋdʒɛstʃɚ|something you do or move to show a feeling
entertain|動詞|娛樂；招待|He entertained the children with stories.|他說故事逗孩子們開心。|ˏɛntɚˋten|to make people laugh or enjoy themselves
fantastic|形容詞|極好的|The view is fantastic.|景色真棒。|fænˋtæstɪk|very good; wonderful
assign|動詞|分派|The teacher assigned us a project.|老師分派了一項作業給我們。|əˋsaɪn|to give someone a particular job or something to do
inflation|名詞|通貨膨脹|Inflation makes everything more expensive.|通貨膨脹讓所有東西都變貴。|ɪnˋfleʃən|a general rise in prices
historic|形容詞|歷史性的、有歷史意義的|This is a historic building.|這是一棟歷史建築。|hɪˋstɔrɪk|important in history
injure|動詞|使受傷|He injured his back at work.|他工作時傷到背部。|ˋɪndʒɚ|to hurt a part of the body
remote|形容詞|遙遠的；遠端的|They live in a remote village.|他們住在偏遠的村莊。|rɪˋmot|far away
therapy|名詞|治療|She goes to therapy once a week.|她每週去做一次治療。|ˋθɛrəpɪ|treatment for a problem of the mind or body
orange|名詞|柳橙；（形容詞）橘色的|Would you like an orange?|你要吃柳橙嗎？|ˋɔrɪndʒ|a round, sweet fruit with thick skin
twist|動詞|扭轉、扭傷|Twist the lid to open the jar.|轉動蓋子把罐子打開。|twɪst|to turn something with your hand
personnel|名詞|全體人員|Only medical personnel can enter.|只有醫護人員可以進入。|ˏpɝsəˋnɛl|the people who work for an organization
imagination|名詞|想像力|Children have a great imagination.|孩子的想像力很豐富。|ɪˏmædʒəˋneʃən|the ability to form pictures and ideas in your mind
disagree|動詞|不同意|I'm sorry, but I disagree.|抱歉，我不同意。|ˏdɪsəˋgri|to have a different opinion from someone
throat|名詞|喉嚨|I have a sore throat.|我喉嚨痛。|θrot|the inside part of your neck
insight|名詞|深刻的見解|The book gave me a new insight.|這本書給了我新的見解。|ˋɪnˏsaɪt|a clear understanding of something
tackle|動詞|著手處理|Let's tackle the biggest problem first.|我們先處理最大的問題吧。|ˋtækəl|to take action to solve a difficult problem
forever|副詞|永遠|I will remember this day forever.|我會永遠記得這一天。|fɚˋɛvɚ|for all time
exceed|動詞|超過|Do not exceed the speed limit.|不要超速。|ɪkˋsid|to go over a number or limit
expenditure|名詞|支出|We need to cut our expenditure.|我們需要削減支出。|ɪkˋspɛndətʃɚ|the amount of money spent
joy|名詞|喜悅|Her face was full of joy.|她滿臉喜悅。|dʒɔɪ|a feeling of great happiness and pleasure
pregnant|形容詞|懷孕的|My sister is six months pregnant.|我姊姊懷孕六個月了。|ˋprɛgnənt|having a baby growing inside the body
reliable|形容詞|可靠的|I need a reliable car.|我需要一台可靠的車。|rɪˋlaɪəbəl|deserving of your trust, dependable
gear|名詞|裝備；排檔|We bought some camping gear.|我們買了一些露營裝備。|gɪr|the things you need for an activity
click|動詞|點擊|Click here to learn more.|點這裡了解更多。|klɪk|to press a button on a computer mouse
poet|名詞|詩人|He is a famous poet.|他是有名的詩人。|ˋpoɪt|a person who writes poems
fortune|名詞|一大筆錢；運氣|This watch cost a fortune.|這支手錶花了一大筆錢。|ˋfɔrtʃən|a very large amount of money
ceremony|名詞|典禮|The wedding ceremony starts at two.|結婚典禮兩點開始。|ˋsɛrəˏmonɪ|a formal event such as a wedding
pile|名詞|一堆|There is a pile of books on my desk.|我桌上有一堆書。|paɪl|a group of things one on top of another
pig|名詞|豬|The farmer has ten pigs.|這位農夫養了十隻豬。|pɪg|a farm animal kept for its meat
mixture|名詞|混合物|Pour the mixture into a bowl.|把混合好的材料倒進碗裡。|ˋmɪkstʃɚ|something made by combining two or more things
automatically|副詞|自動地|The door opens automatically.|門會自動打開。|ˏɔtəˋmætɪklɪ|by itself, without a person
scholar|名詞|學者|She is a respected scholar.|她是受人敬重的學者。|ˋskɑlɚ|a person who knows a lot about a subject
psychological|形容詞|心理的|Stress can cause psychological problems.|壓力會造成心理問題。|ˏsaɪkəˋlɑdʒɪkəl|having to do with the mind
dramatically|副詞|劇烈地、大幅地|Prices have risen dramatically.|價格大幅上漲。|drəˋmætɪklɪ|in a sudden or extreme manner
stake|名詞|利害關係；（at stake）攸關|His job is at stake.|他的工作可能不保。|stek|(at stake) that could be lost
creature|名詞|生物|Strange creatures live in the deep sea.|深海裡住著奇怪的生物。|ˋkritʃɚ|an animal of any type
partnership|名詞|合作關係|The two schools formed a partnership.|兩所學校建立了合作關係。|ˋpɑrtnɚˏʃɪp|the state of working together
participation|名詞|參與|Thank you for your participation.|謝謝你的參與。|pɑrˏtɪsəˋpeʃən|the act of being involved in something
clause|名詞|條款；子句|Read the last clause of the contract.|看一下合約的最後一條。|klɔz|a part of a legal document
penalty|名詞|處罰、罰款|There is a penalty for late payment.|遲繳要付罰金。|ˋpɛnəltɪ|a punishment for breaking a rule
chamber|名詞|會議廳；（特定用途的）房間|The meeting is in the council chamber.|會議在議事廳舉行。|ˋtʃembɚ|a large room used for official meetings
fancy|形容詞|高級的、花俏的|We went to a fancy restaurant.|我們去了一家高級餐廳。|ˋfænsɪ|expensive and special; not plain
poetry|名詞|詩（總稱）|She enjoys reading poetry.|她喜歡讀詩。|ˋpoɪtrɪ|poems in general
chat|動詞|聊天；（名詞）聊天|We chat online every night.|我們每晚在網路上聊天。|tʃæt|to talk in a friendly, relaxed way
clothing|名詞|衣物（總稱）|Bring warm clothing for the trip.|旅行請帶保暖衣物。|ˋkloðɪŋ|things you wear on your body
evolve|動詞|演變、進化|Languages evolve over time.|語言會隨著時間演變。|ɪˋvɑlv|to slowly change or develop into something better
sake|名詞|緣故（for the sake of）|They stayed together for the sake of the kids.|他們為了孩子繼續在一起。|sek|the good or benefit of someone or something
shelf|名詞|架子|Put the book back on the shelf.|把書放回架子上。|ʃɛlf|a flat board on which you put things
boost|動詞|提升|Exercise can boost your mood.|運動可以提振心情。|bust|to make something better or stronger
tail|名詞|尾巴|The dog is wagging its tail.|狗在搖尾巴。|tel|the long part at the back end of an animal
possession|名詞|擁有物；持有|This ring is my most valued possession.|這枚戒指是我最珍貴的東西。|pəˋzɛʃən|something that you own
abortion|名詞|墮胎|Abortion is legal in some countries.|墮胎在某些國家是合法的。|əˋbɔrʃən|a medical operation to end a pregnancy
curious|形容詞|好奇的|I'm curious about your job.|我對你的工作很好奇。|ˋkjʊrɪəs|wanting to know more about something
wooden|形容詞|木製的|He made a wooden chair.|他做了一張木椅。|ˋwʊdən|made of wood
boom|名詞|繁榮、激增|There was a boom in online shopping.|網路購物曾大幅成長。|bum|a quick increase in business
tale|名詞|故事|It is a tale about a brave girl.|這是關於一個勇敢女孩的故事。|tel|a story, often about imaginary events
democratic|形容詞|民主的|We live in a democratic country.|我們生活在民主國家。|ˏdɛməˋkrætɪk|having leaders chosen by voters
maintenance|名詞|維修、保養|The elevator is closed for maintenance.|電梯因維修暫停使用。|ˋmentənəns|work that keeps a machine in good condition
consequently|副詞|因此|He overslept and consequently was late.|他睡過頭，因此遲到了。|ˋkɑnsəkwəntlɪ|as a result
pot|名詞|鍋子、壺|I made a pot of soup.|我煮了一鍋湯。|pɑt|a deep, round container that is used for cooking
cow|名詞|母牛|The cows are eating grass.|母牛在吃草。|kaʊ|a large farm animal that gives milk
strengthen|動詞|加強|This exercise will strengthen your legs.|這個運動會強化你的腿部。|ˋstrɛŋθən|to make something stronger
whilst|連接詞|當…的時候（英式）|Please don't talk whilst I'm speaking.|我說話時請不要講話。|waɪlst|during the time that; at the same time
constraint|名詞|限制|We have time and budget constraints.|我們有時間和預算的限制。|kənˋstrent|something that limits what you can do
fold|動詞|摺疊|Please fold your clothes.|請把衣服摺好。|fold|to bend cloth or paper so one part covers another
bin|名詞|垃圾桶、箱子|Put your trash in the bin.|把垃圾丟進垃圾桶。|bɪn|a container for trash or for storing things
undergo|動詞|經歷、接受|She will undergo surgery next week.|她下週將接受手術。|ˏʌndɚˋgo|to experience something, often bad
potentially|副詞|可能地|This is a potentially dangerous situation.|這是可能有危險的情況。|pəˋtɛnʃəlɪ|possibly in the future
scope|名詞|範圍|That is outside the scope of this meeting.|那不在這次會議的範圍內。|skop|the range of things that something covers
pretend|動詞|假裝|Don't pretend you didn't hear me.|別假裝沒聽到我說話。|prɪˋtɛnd|to act as if something is true when it is not
diversity|名詞|多樣性|The city is proud of its diversity.|這座城市以它的多元為榮。|daɪˋvɝsətɪ|the state of having many different kinds
allege|動詞|指控、聲稱|They allege that he stole the money.|他們指控他偷了錢。|əˋlɛdʒ|to say something is true without proof
pride|名詞|驕傲、自豪|She takes pride in her work.|她以自己的工作為榮。|praɪd|a good feeling about what you have done
intense|形容詞|強烈的|The heat was intense.|熱得很厲害。|ɪnˋtɛns|very strong, great, or extreme in degree
inquiry|名詞|詢問；調查|Thank you for your inquiry.|謝謝您的詢問。|ɪnˋkwaɪrɪ|a request for information
resign|動詞|辭職|He decided to resign from his job.|他決定辭職。|rɪˋzaɪn|to leave a job because you want to
craft|名詞|工藝、手工藝|She sells her crafts at the market.|她在市集賣自己做的手工藝品。|kræft|things made by hand with skill
strict|形容詞|嚴格的|My parents were very strict.|我爸媽以前很嚴格。|strɪkt|making people obey rules
concrete|形容詞|具體的；（名詞）混凝土|We need a concrete plan.|我們需要具體的計畫。|ˋkɑnkrit|clear and exact; based on facts
shell|名詞|殼|She found a shell on the beach.|她在海灘上找到一個貝殼。|ʃɛl|the hard outer cover of a sea animal or egg
damn|感嘆詞|（粗話）可惡、該死|Damn, I forgot my wallet.|可惡，我忘了帶錢包。|dæm|a rude word used when you are annoyed
distinct|形容詞|明顯不同的|The two flavors are quite distinct.|這兩種口味很不一樣。|dɪˋstɪŋkt|clearly different
humor|名詞|幽默|He has a good sense of humor.|他很有幽默感。|ˋhjumɚ|the ability to see what is funny
limitation|名詞|限制、侷限|Everyone has their own limitations.|每個人都有自己的侷限。|ˏlɪmɪˋteʃən|a thing that you cannot do well
indication|名詞|跡象|There is no indication of a problem.|沒有任何出問題的跡象。|ˏɪndəˋkeʃən|a sign that something is true or may happen
stability|名詞|穩定|Children need love and stability.|孩子需要愛和穩定。|stəˋbɪlətɪ|the state of being steady and not changing
wise|形容詞|有智慧的、明智的|That was a wise decision.|那是明智的決定。|waɪz|showing good judgment
neglect|動詞|忽略、疏於照顧|Don't neglect your health.|不要忽略你的健康。|nɪˋglɛkt|to fail to take care of something
compose|動詞|作曲；組成|He composed this song for his wife.|他為妻子寫了這首歌。|kəmˋpoz|to write music
jail|名詞|監獄|He went to jail for stealing.|他因偷竊入獄。|dʒel|a place where criminals are kept
shelter|名詞|遮蔽處、收容所|We adopted a cat from the shelter.|我們從收容所領養了一隻貓。|ˋʃɛltɚ|a safe place for people or animals to stay
mere|形容詞|僅僅的|The trip took a mere ten minutes.|這趟路只花了十分鐘。|mɪr|small and unimportant
carbon|名詞|碳|Trees take in carbon from the air.|樹會吸收空氣中的碳。|ˋkɑrbən|a chemical element found in all living things
regulate|動詞|調節、管制|This button regulates the temperature.|這個按鈕調節溫度。|ˋrɛgjəˏlet|to control something, such as heat or speed
cheese|名詞|起司|I'd like a cheese sandwich.|我要一份起司三明治。|tʃiz|a yellow or white food made from milk
trigger|動詞|引發|Certain foods can trigger a headache.|某些食物會引發頭痛。|ˋtrɪgɚ|to make something start happening
pipe|名詞|管子|The water pipe is leaking.|水管在漏水。|paɪp|a long tube that carries water or gas
destruction|名詞|破壞|The storm caused great destruction.|暴風雨造成很大的破壞。|dɪˋstrʌkʃən|very great damage
guitar|名詞|吉他|I'm learning to play the guitar.|我正在學吉他。|gɪˋtɑr|a musical instrument with six strings
flag|名詞|旗子|There is a flag on the roof.|屋頂上有一面旗子。|flæg|a piece of cloth with the colors of a country
piano|名詞|鋼琴|She plays the piano very well.|她鋼琴彈得很好。|pɪˋæno|a large musical instrument with black and white keys
magic|名詞|魔法、魔術|He showed us a magic trick.|他變了一個魔術給我們看。|ˋmædʒɪk|a special power that allows impossible things to happen
mystery|名詞|謎|His age is a mystery.|他的年齡是個謎。|ˋmɪstərɪ|something that nobody can explain
ski|動詞|滑雪|Do you know how to ski?|你會滑雪嗎？|ski|to move over snow on two long, flat boards
whisper|動詞|小聲說|She whispered something in my ear.|她在我耳邊小聲說了些話。|ˋwɪspɚ|to speak very quietly
rear|名詞|後面|The parking lot is at the rear of the hotel.|停車場在飯店後面。|rɪr|the back part of something
menu|名詞|菜單|Could I see the menu, please?|可以給我看菜單嗎？|ˋmɛnju|a list of the food in a restaurant
species|名詞|物種|This species of bird is very rare.|這種鳥非常稀有。|ˋspiʃɪz|a group of animals or plants of the same kind
moon|名詞|月亮|The moon is very bright tonight.|今晚的月亮很亮。|mun|the round object that goes around the earth
presumably|副詞|大概、想必|Presumably, he missed the bus.|他大概是沒趕上公車。|prɪˋzuməblɪ|used to say you think something is likely
bless|動詞|祝福、保佑|Bless you!|保重！（別人打噴嚏時說）|blɛs|to ask God to protect someone
airline|名詞|航空公司|Which airline are you flying with?|你搭哪家航空？|ˋɛrˏlaɪn|a company that carries people by plane
amendment|名詞|修正（案）|They made an amendment to the contract.|他們對合約做了修正。|əˋmɛndmənt|a change, addition, or improvement to something
grandmother|名詞|祖母、外婆|My grandmother is ninety years old.|我奶奶九十歲。|ˋgrændˏmʌðɚ|mother of your mother or father
jury|名詞|陪審團|The jury reached a decision.|陪審團做出了決定。|ˋdʒʊrɪ|the group of people who decide a court case
cooperation|名詞|合作|Thank you for your cooperation.|謝謝您的合作。|koˏɑpəˋreʃən|the act of working together
civilian|名詞|平民|Many civilians were hurt in the war.|許多平民在戰爭中受傷。|səˋvɪljən|an ordinary person who is not in the army
composition|名詞|作文、作品；組成|She wrote a composition about her family.|她寫了一篇關於家人的作文。|ˏkɑmpəˋzɪʃən|a short piece of writing done for school
coin|名詞|硬幣|I found a coin on the street.|我在街上撿到一枚硬幣。|kɔɪn|a round piece of metal used as money
regardless|副詞|不管、無論如何|We will go regardless of the weather.|不管天氣如何我們都會去。|rɪˋgɑrdlɪs|(regardless of) not being affected by something
scan|動詞|掃描|Scan this code with your phone.|用手機掃描這個條碼。|skæn|to read a code or picture with a machine
bunch|名詞|一束、一群|He bought a bunch of flowers.|他買了一束花。|bʌntʃ|a group of things of the same kind
racial|形容詞|種族的|The film is about racial equality.|這部電影是關於種族平等。|ˋreʃəl|about a person's race
greet|動詞|問候、迎接|She greets every customer with a smile.|她用微笑迎接每位顧客。|grit|to welcome someone with friendly words
hopefully|副詞|希望|Hopefully, it won't rain tomorrow.|希望明天不會下雨。|ˋhopfəlɪ|used to say what you hope will happen
sanction|名詞|制裁|The sanctions hurt the economy.|制裁傷害了經濟。|ˋsæŋkʃən|an action to punish a country, such as stopping trade
trick|名詞|把戲、訣竅|There is a trick to opening this door.|開這扇門有訣竅。|trɪk|a clever way of doing something; an act that fools people
paragraph|名詞|段落|Read the first paragraph aloud.|大聲念出第一段。|ˋpærəˏgræf|a part of a text that starts on a new line
maker|名詞|製造者|I bought a new coffee maker.|我買了一台新的咖啡機。|ˋmekɚ|a person, company, or machine that makes things
chocolate|名詞|巧克力|Would you like some chocolate?|你想吃點巧克力嗎？|ˋtʃɔkəlɪt|a sweet brown food made from cocoa beans
stimulate|動詞|刺激|Coffee stimulates the brain.|咖啡能刺激大腦。|ˋstɪmjəˏlet|to make something more active
belt|名詞|皮帶、帶子|Please fasten your seat belt.|請繫好安全帶。|bɛlt|a band that goes around the waist
potato|名詞|馬鈴薯|I'd like a baked potato.|我要一份烤馬鈴薯。|pəˋteˏto|a round vegetable that grows under the ground
narrative|名詞|敘述、故事|The narrative is easy to follow.|故事的敘述很容易懂。|ˋnærətɪv|a story
tissue|名詞|面紙；（身體）組織|Can you pass me a tissue?|可以遞一張面紙給我嗎？|ˋtɪʃu|a piece of thin, soft paper
barely|副詞|勉強、幾乎不|I could barely stay awake.|我幾乎要睡著了。|ˋbɛrlɪ|almost not
invent|動詞|發明|Who invented the telephone?|誰發明了電話？|ɪnˋvɛnt|to create something useful for the first time
tourism|名詞|觀光業|Tourism is important to this island.|觀光業對這座島很重要。|ˋtʊrɪzəm|the business of serving people on vacation
pro|名詞|職業選手、高手|He plays tennis like a pro.|他打網球像職業選手一樣。|pro|a person who is very good at something
stair|名詞|樓梯|Take the stairs to the second floor.|走樓梯到二樓。|stɛr|steps that go from one level to another
hesitate|動詞|猶豫|Don't hesitate to ask me.|有問題儘管問我。|ˋhɛzəˏtet|to stop before doing something because you are unsure
shine|動詞|發光、照耀|The sun is going to shine today.|今天會出太陽。|ʃaɪn|to give out light
motivation|名詞|動力|I have no motivation to study today.|我今天沒有動力讀書。|ˏmotəˋveʃən|the feeling of wanting to do something
romantic|形容詞|浪漫的|We had a romantic dinner.|我們吃了一頓浪漫的晚餐。|roˋmæntɪk|about love between two people
firmly|副詞|堅定地、牢牢地|Hold the rope firmly.|牢牢抓住繩子。|ˋfɝmlɪ|in a strong, steady way
interior|名詞|內部|The interior of the car is clean.|車子內部很乾淨。|ɪnˋtɪrɪɚ|the inside part of something
stomach|名詞|胃、肚子|My stomach hurts.|我肚子痛。|ˋstʌmək|the part of the body where food goes
nowhere|副詞|任何地方都沒有|There is nowhere to sit.|沒有地方可以坐。|ˋnoˏwɛr|not in or to any place
pray|動詞|祈禱|I will pray for you.|我會為你祈禱。|pre|to speak to God to ask for something
championship|名詞|錦標賽、冠軍|They won the national championship.|他們贏得了全國冠軍。|ˋtʃæmpɪənˏʃɪp|a competition to find the best player or team
servant|名詞|僕人|The king had many servants.|國王有很多僕人。|ˋsɝvənt|a person who works in another person's house
immigrant|名詞|移民|My grandparents were immigrants.|我的祖父母是移民。|ˋɪməgrənt|a person who comes to live in another country
excess|名詞|過量|An excess of sugar is bad for you.|過量的糖對你不好。|ɪkˋsɛs|the amount that is more than necessary
complexity|名詞|複雜性|I didn't expect the complexity of this task.|我沒料到這項工作這麼複雜。|kəmˋplɛksətɪ|the state of having many difficult parts
liability|名詞|責任（法律）；負債|The company accepted liability for the accident.|公司承擔了這起事故的責任。|ˏlaɪəˋbɪlətɪ|legal duty to pay for damage or debt
surprisingly|副詞|令人驚訝地|The exam was surprisingly easy.|考試出乎意料地簡單。|sɚˋpraɪzɪŋlɪ|in an unexpected way
extract|動詞|取出、提取|The dentist had to extract the tooth.|牙醫必須拔掉那顆牙。|ɪkˋstrækt|to take something out
implementation|名詞|實施|The implementation of the plan took a year.|這項計畫花了一年實施。|ˏɪmpləmɛnˋteʃən|the act of starting to use a plan or system
bias|名詞|偏見|The article shows a clear bias.|這篇文章有明顯的偏見。|ˋbaɪəs|a feeling for or against something that is not fair
differently|副詞|不同地|I would do it differently next time.|下次我會用不同的方式做。|ˋdɪfərəntlɪ|in a way that is not the same
catalog|名詞|目錄|You can order from the catalog.|你可以從目錄上訂購。|ˋkætəˏlɔg|a list of things that you can buy
continuous|形容詞|連續不斷的|We had three days of continuous rain.|連續下了三天的雨。|kənˋtɪnjuəs|happening without stopping
golden|形容詞|金色的|The dog has a golden coat.|這隻狗有金色的毛。|ˋgoldən|having the color of gold
stamp|名詞|郵票；印章|I need a stamp for this letter.|這封信需要一張郵票。|stæmp|a small piece of paper you stick on a letter
guideline|名詞|準則、指南|Please follow the safety guidelines.|請遵守安全準則。|ˋgaɪdˏlaɪn|(guidelines) rules or advice on how to do something
envelope|名詞|信封|Write the address on the envelope.|把地址寫在信封上。|ˋɛnvəˏlop|a paper cover for a letter
knife|名詞|刀|Cut the bread with a knife.|用刀切麵包。|naɪf|a tool with a sharp blade for cutting
biological|形容詞|生物的；親生的|She never met her biological father.|她從沒見過親生父親。|ˏbaɪəˋlɑdʒɪkəl|related by birth; about living things
consume|動詞|消耗、食用|This car consumes a lot of gas.|這台車很耗油。|kənˋsum|to eat, drink, buy or use up something
luxury|名詞|奢侈（品）|A long vacation is a luxury for me.|長假對我來說是奢侈。|ˋlʌkʃərɪ|something nice and expensive that you do not need
weekly|形容詞|每週的|We have a weekly meeting on Mondays.|我們每週一有週會。|ˋwiklɪ|happening once a week
wherever|連接詞|無論在哪裡|I take my phone wherever I go.|我去哪裡都帶著手機。|wɛrˋɛvɚ|in or to any place
bite|動詞|咬；（名詞）一口|Does your dog bite?|你的狗會咬人嗎？|baɪt|to press down on or cut into something with the teeth
printer|名詞|印表機|The printer is out of paper.|印表機沒紙了。|ˋprɪntɚ|a machine that puts text and pictures on paper
firstly|副詞|首先|Firstly, thank you all for coming.|首先，謝謝大家前來。|ˋfɝstlɪ|before anything else
anxious|形容詞|焦慮的|I feel anxious before exams.|我考試前會焦慮。|ˋæŋkʃəs|afraid of what may happen; worried and nervous
adventure|名詞|冒險|Our trip was a great adventure.|我們的旅行是一場精彩的冒險。|ədˋvɛntʃɚ|an exciting and often dangerous experience
fence|名詞|圍欄|The dog jumped over the fence.|狗跳過了圍欄。|fɛns|a wall of wood or wire around an area
exhaust|動詞|使筋疲力盡；用盡|Long meetings exhaust me.|漫長的會議讓我筋疲力盡。|ɪgˋzɔst|to make someone very tired
attraction|名詞|景點；吸引力|This temple is a popular attraction.|這座廟是熱門景點。|əˋtrækʃən|a place that many people want to visit
ocean|名詞|海洋|I can see the ocean from my window.|我從窗戶看得到海。|ˋoʃən|a very large area of salt water
quietly|副詞|安靜地|Please close the door quietly.|請輕輕關門。|ˋkwaɪətlɪ|making little sound
castle|名詞|城堡|We visited an old castle.|我們參觀了一座古堡。|ˋkæsəl|a large, strong building where kings lived
veteran|名詞|老手；退伍軍人|He is a veteran teacher.|他是資深教師。|ˋvɛtərən|a person with a lot of experience
reflection|名詞|倒影；反思|I saw my reflection in the water.|我看到自己在水中的倒影。|rɪˋflɛkʃən|the image you see in a mirror or water
nerve|名詞|勇氣；神經|I didn't have the nerve to ask.|我沒有勇氣問。|nɝv|the courage to do something
determination|名詞|決心|I admire your determination.|我佩服你的決心。|dɪˏtɝməˋneʃən|the will to keep trying when it is difficult
altogether|副詞|總共；完全|There are ten of us altogether.|我們總共十個人。|ˏɔltəˋgɛðɚ|in total; completely
fiction|名詞|小說、虛構|I mostly read fiction.|我大多讀小說。|ˋfɪkʃən|stories about people and events that are not real
carpet|名詞|地毯|I spilled coffee on the carpet.|我把咖啡灑在地毯上了。|ˋkɑrpɪt|a thick cloth covering for a floor
cluster|名詞|群、串|There is a cluster of shops near the station.|車站附近有一群商店。|ˋklʌstɚ|a group of things close together
confusion|名詞|混亂、困惑|Sorry for the confusion.|抱歉造成混淆。|kənˋfjuʒən|a situation in which people do not understand
hurry|動詞|趕快；（名詞）匆忙|Hurry up, we're late!|快點，我們遲到了！|ˋhɝɪ|to move quickly
logic|名詞|邏輯|I don't understand your logic.|我不懂你的邏輯。|ˋlɑdʒɪk|a way of thinking that uses facts and reasons
controversial|形容詞|有爭議的|It is a controversial topic.|這是有爭議的話題。|ˏkɑntrəˋvɝʃəl|causing a lot of argument
raw|形容詞|生的、未加工的|I don't eat raw fish.|我不吃生魚。|rɔ|not cooked
grammar|名詞|文法|English grammar is not easy.|英文文法不簡單。|ˋgræmɚ|rules that explain how words are used in a language
revise|動詞|修改|Please revise your report.|請修改你的報告。|rɪˋvaɪz|to make changes to improve something
hint|名詞|提示|Can you give me a hint?|可以給我一點提示嗎？|hɪnt|something that helps you guess an answer
hook|名詞|鉤子|Hang your coat on the hook.|把外套掛在鉤子上。|hʊk|a bent piece of metal for hanging things on
bell|名詞|鈴、鐘|The school bell rings at eight.|學校八點打鐘。|bɛl|a metal object that rings
liquid|名詞|液體|You can't take liquids on the plane.|你不能帶液體上飛機。|ˋlɪkwɪd|something that flows like water
panic|動詞|驚慌；（名詞）恐慌|Don't panic. We have time.|別慌，我們還有時間。|ˋpænɪk|to suddenly become very afraid
uncle|名詞|叔叔、伯伯、舅舅|My uncle taught me to fish.|我叔叔教我釣魚。|ˋʌŋkəl|the brother of your father or mother
rice|名詞|米、飯|We eat rice every day.|我們每天吃飯。|raɪs|white or brown grains used as food
slope|名詞|斜坡|The slope is too steep for bikes.|這個坡太陡，不能騎車。|slop|an area of land that is higher on one side than the other
happiness|名詞|幸福|Money can't buy happiness.|錢買不到幸福。|ˋhæpɪnɪs|the feeling of being happy
genuine|形容詞|真正的、真誠的|Is this bag genuine leather?|這個包包是真皮的嗎？|ˋdʒɛnjuɪn|real; not false
vessel|名詞|船；容器|A fishing vessel entered the port.|一艘漁船進入港口。|ˋvɛsəl|a ship or large boat
verb|名詞|動詞|Every sentence needs a verb.|每個句子都需要動詞。|vɝb|a word that shows an action or state
reckon|動詞|認為、估計（口語）|I reckon it will rain soon.|我看快要下雨了。|ˋrɛkən|to think that something is true
silly|形容詞|傻的、愚蠢的|Don't be silly.|別傻了。|ˋsɪlɪ|not serious or sensible
transportation|名詞|交通運輸|Public transportation is cheap here.|這裡的大眾運輸很便宜。|ˏtrænspɚˋteʃən|the moving of people or goods from place to place
harbor|名詞|港口|The boats are in the harbor.|船都停在港口。|ˋhɑrbɚ|an area of water where ships can stay safely
comedy|名詞|喜劇|Let's watch a comedy tonight.|今晚來看喜劇吧。|ˋkɑmədɪ|a funny film or play
chase|動詞|追趕|My cat likes to chase birds.|我的貓喜歡追鳥。|tʃes|to follow and try to catch someone or something
storage|名詞|儲存（空間）|My phone has no storage left.|我的手機沒有儲存空間了。|ˋstɔrɪdʒ|space for keeping things
universe|名詞|宇宙|The universe is still expanding.|宇宙仍在擴張。|ˋjunəˏvɝs|all of space and everything in it
horrible|形容詞|可怕的、糟糕的|The food was horrible.|食物難吃極了。|ˋhɔrəbəl|very bad or unpleasant
sheep|名詞|羊（綿羊）|There are sheep on the hill.|山坡上有羊。|ʃip|a farm animal kept for its wool and meat
lover|名詞|愛好者；情人|She is a real animal lover.|她真的很愛動物。|ˋlʌvɚ|a person who likes something very much
rat|名詞|老鼠（大）|I saw a rat behind the restaurant.|我在餐廳後面看到一隻老鼠。|ræt|an animal that looks like a large mouse
portrait|名詞|肖像|There is a portrait of her on the wall.|牆上有一幅她的肖像。|ˋportret|a picture of a person
innocent|形容詞|無辜的、天真的|The man said he was innocent.|那名男子說他是無辜的。|ˋɪnəsənt|not having done anything wrong or bad
substitute|名詞|代替品、代替者|You can use honey as a substitute for sugar.|你可以用蜂蜜代替糖。|ˋsʌbstəˏtut|a person or thing that takes the place of something
supplement|名詞|補充品|I take a vitamin supplement.|我吃維他命補充品。|ˋsʌpləmənt|something you take or add to get what is missing
adjustment|名詞|調整|I made a small adjustment to the plan.|我對計畫做了小調整。|əˋdʒʌstmənt|a small change to make something function better
reasonably|副詞|相當地、合理地|The food is good and reasonably cheap.|食物好吃而且相當便宜。|ˋrizənəblɪ|quite, but not very; in a fair way
filter|名詞|濾網；（動詞）過濾|You should change the water filter.|你應該更換濾水器的濾心。|ˋfɪltɚ|a device that takes dirt out of a liquid or gas
flexible|形容詞|有彈性的|My working hours are flexible.|我的工作時間很彈性。|ˋflɛksəbəl|able to change easily
abstract|形容詞|抽象的|I don't understand abstract art.|我看不懂抽象藝術。|ˋæbstrækt|(of art) made of shapes, not showing real things
tent|名詞|帳篷|We slept in a tent.|我們睡在帳篷裡。|tɛnt|a cloth shelter used for camping
precise|形容詞|精確的|Please give me precise directions.|請給我精確的路線。|prɪˋsaɪs|exact and clear
distant|形容詞|遙遠的|He is a distant relative of mine.|他是我的遠房親戚。|ˋdɪstənt|far away; not closely related
stranger|名詞|陌生人|Don't talk to strangers.|不要和陌生人說話。|ˋstrendʒɚ|someone you do not know
shade|名詞|陰涼處|Let's sit in the shade.|我們坐在陰涼處吧。|ʃed|a cool, dark area out of the sun
grain|名詞|穀物、顆粒|Bread is made from grain.|麵包是用穀物做的。|gren|the seeds of plants used for food
situate|動詞|使位於（be situated）|The hotel is situated near the lake.|飯店位於湖邊。|ˋsɪtʃuˏet|to put something in a certain place
summarize|動詞|總結|Can you summarize the main points?|你可以總結重點嗎？|ˋsʌməˏraɪz|to give only the main points of something
leap|動詞|跳躍|The cat can leap onto the roof.|貓可以跳上屋頂。|lip|to jump high or far
snap|動詞|啪地折斷；厲聲說|The branch snapped in the wind.|樹枝在風中啪地斷了。|snæp|to break suddenly with a sharp sound
probability|名詞|機率|The probability of rain is high.|下雨的機率很高。|ˏprɑbəˋbɪlətɪ|how likely it is that something will happen
leather|名詞|皮革|He wears a leather jacket.|他穿皮夾克。|ˋlɛðɚ|a material made from the skin of an animal
uncertainty|名詞|不確定|There is a lot of uncertainty about the future.|未來充滿不確定。|ʌnˋsɝtəntɪ|the state of not being sure what will happen
swear|動詞|發誓；罵髒話|I swear I didn't do it.|我發誓不是我做的。|swɛr|to make a serious promise
refugee|名詞|難民|The refugees need food and water.|難民需要食物和水。|ˏrɛfjʊˋdʒi|a person who had to leave a country because of war
shore|名詞|岸|We walked along the shore.|我們沿著岸邊散步。|ʃɔr|land along the edge of an area of water
monthly|形容詞|每月的|The monthly fee is ten dollars.|月費是十美元。|ˋmʌnθlɪ|happening once a month
comprise|動詞|包含、由…組成|The set comprises six cups.|這一組包含六個杯子。|kəmˋpraɪz|to be made up of
stir|動詞|攪拌|Stir the soup slowly.|慢慢攪拌湯。|stɝ|to move a spoon around in a liquid to mix it
excitement|名詞|興奮|The children jumped with excitement.|孩子們興奮得跳起來。|ɪkˋsaɪtmənt|a very happy and interested feeling
sigh|動詞|嘆氣；（名詞）嘆息|She sighed and closed the book.|她嘆了口氣，把書闔上。|saɪ|to breathe out loudly because you are sad or tired
pregnancy|名詞|懷孕|She felt tired during her pregnancy.|她懷孕期間覺得很疲倦。|ˋprɛgnənsɪ|the time when a baby is growing inside a woman
experimental|形容詞|實驗性的|This is an experimental treatment.|這是實驗性的治療。|ɪkˏspɛrɪˋmɛntəl|new and still being tested
institutional|形容詞|機構的、制度的|The school needs institutional change.|這所學校需要制度上的改變。|ˏɪnstɪˋtuʃənəl|about a large organization, such as a school
slice|名詞|一片|Would you like a slice of pizza?|你想來一片披薩嗎？|slaɪs|a thin, flat piece cut from food
wander|動詞|閒逛、漫步|I like to wander around the old streets.|我喜歡在老街閒逛。|ˋwɑndɚ|to walk around with no special purpose
empire|名詞|帝國|The book is about the Roman Empire.|這本書是關於羅馬帝國。|ˋɛmpaɪr|a group of countries controlled by one government
subsequently|副詞|隨後|He was hurt and subsequently left the team.|他受傷了，隨後離開了球隊。|ˋsʌbsəkwəntlɪ|after something else has happened
gentle|形容詞|溫柔的、溫和的|Be gentle with the baby.|對寶寶要溫柔。|ˋdʒɛntəl|kind and quiet in nature; not harsh or violent
attendance|名詞|出席|Attendance at the meeting is required.|這場會議必須出席。|əˋtɛndəns|the act of being at an event
ownership|名詞|所有權|He took ownership of the house last year.|他去年取得房子的所有權。|ˋonɚˏʃɪp|the legal right to have something belong to you
qualification|名詞|資格、學歷|What qualifications do you have?|你有什麼資格？|ˏkwɑləfəˋkeʃən|(qualifications) exams passed or skills for a job
suspend|動詞|暫停|They suspended the game because of rain.|他們因為下雨暫停比賽。|səˋspɛnd|to stop something for a period of time; to interrupt
functional|形容詞|實用的、能運作的|The kitchen is small but functional.|廚房雖小但很實用。|ˋfʌŋkʃənəl|useful and working well
voluntary|形容詞|自願的|Joining the club is voluntary.|參加社團是自願的。|ˋvɑlənˏtɛrɪ|done because you want to, not because you must
pale|形容詞|蒼白的、淡的|You look pale. Are you okay?|你臉色蒼白，還好嗎？|pel|light in color
stain|名詞|汙漬|There is a coffee stain on my shirt.|我的襯衫上有咖啡漬。|sten|a dirty mark that is hard to remove
athlete|名詞|運動員|She is a professional athlete.|她是職業運動員。|ˋæθˏlit|a person trained to compete in sports
organic|形容詞|有機的|I buy organic vegetables.|我買有機蔬菜。|ɔrˋgænɪk|grown without chemicals
tongue|名詞|舌頭|I burned my tongue on the soup.|我喝湯燙到舌頭。|tʌŋ|the soft part in your mouth used to taste and speak
server|名詞|伺服器；服務生|The server is down.|伺服器當機了。|ˋsɝvɚ|a computer that gives information to other computers
structural|形容詞|結構的|The house has structural damage.|這間房子有結構上的損壞。|ˋstrʌktʃərəl|related to the way something is built or organized
website|名詞|網站|Check our website for more information.|更多資訊請看我們的網站。|ˋwɛbˏsaɪt|a set of pages on the internet
fool|名詞|傻瓜；（動詞）愚弄|I felt like a fool.|我覺得自己像個傻瓜。|ful|a silly person
alongside|介系詞|在…旁邊、與…一起|She works alongside her husband.|她和丈夫一起工作。|əˋlɔŋˏsaɪd|side by side with something
unite|動詞|團結、聯合|Music can unite people.|音樂能讓人們團結。|juˋnaɪt|to bring people together as one
gently|副詞|溫柔地、輕輕地|Wash your face gently.|輕輕地洗臉。|ˋdʒɛntlɪ|in a mild, careful, and soft manner
compute|動詞|計算|The app computes the total for you.|這個應用程式會幫你算出總數。|kəmˋpjut|to find an answer by using math
wipe|動詞|擦|Please wipe the table.|請擦桌子。|waɪp|to clean or dry something with a cloth
weird|形容詞|奇怪的|That's weird. My phone won't turn on.|真奇怪，我的手機開不了機。|wɪrd|very strange
gaze|動詞|凝視|She gazed out of the window.|她凝視著窗外。|gez|to look at something for a long time
fade|動詞|褪色、逐漸消失|The colors will fade in the sun.|顏色在陽光下會褪色。|fed|to slowly lose color or strength
cough|動詞|咳嗽；（名詞）咳嗽|I coughed all night.|我咳了一整晚。|kɔf|to force air through your throat with a short, loud noise
hypothesis|名詞|假說|We need to test this hypothesis.|我們需要驗證這個假說。|haɪˋpɑθəsɪs|an idea that has not yet been proved
royal|形容詞|皇家的|The royal family lives here.|皇室住在這裡。|ˋrɔɪəl|concerning a king or queen
theoretical|形容詞|理論的|This is only a theoretical problem.|這只是理論上的問題。|ˏθɪəˋrɛtɪkəl|based on ideas, not on real experience
curtain|名詞|窗簾|Please open the curtains.|請拉開窗簾。|ˋkɝtən|a piece of cloth that covers a window
mayor|名詞|市長|The mayor opened the new park.|市長為新公園揭幕。|ˋmeɚ|the head of a city's government
darkness|名詞|黑暗|I couldn't see anything in the darkness.|我在黑暗中什麼都看不見。|ˋdɑrknɪs|the quality of no or little light
aunt|名詞|阿姨、姑姑、嬸嬸|My aunt makes the best cookies.|我阿姨做的餅乾最好吃。|ænt|the sister of your father or mother
tournament|名詞|錦標賽|Our school won the tennis tournament.|我們學校贏了網球錦標賽。|ˋtʊrnəmənt|a sports competition with many games
registration|名詞|註冊、登記|Registration starts at nine.|九點開始報到。|ˏrɛdʒɪˋstreʃən|the act of putting your name on an official list
fragment|名詞|碎片|They found a fragment of an old cup.|他們發現了一塊古老杯子的碎片。|ˋfrægmənt|a small piece broken off something
listener|名詞|聽眾、聆聽者|You are a good listener.|你很善於傾聽。|ˋlɪsənɚ|someone who pays attention to what is said
immigration|名詞|入境管理；移民|It took an hour to get through immigration.|通過入境檢查花了一小時。|ˏɪməˋgreʃən|the place where passports are checked at an airport
tender|形容詞|嫩的；溫柔的|The meat is very tender.|這肉很嫩。|ˋtɛndɚ|(of food) soft and easy to eat; kind and gentle
density|名詞|密度|The city has a high population density.|這座城市的人口密度很高。|ˋdɛnsətɪ|how many people or things there are in an area
ugly|形容詞|醜的|I think that building is ugly.|我覺得那棟建築很醜。|ˋʌglɪ|unpleasant to look at; not attractive
module|名詞|模組、單元|The course has six modules.|這門課有六個單元。|ˋmɑdʒul|one part of a course or system
faithfully|副詞|忠實地|He faithfully followed the instructions.|他忠實地照著指示做。|ˋfeθfəlɪ|exactly, as you were told or promised
autumn|名詞|秋天|The leaves turn red in autumn.|秋天樹葉會變紅。|ˋɔtəm|the season between summer and winter
cheek|名詞|臉頰|She kissed him on the cheek.|她親了他的臉頰。|tʃik|the soft part of your face below the eye
attachment|名詞|附件；依戀|Please open the attachment.|請打開附件。|əˋtætʃmənt|a file sent with an email
holder|名詞|持有人；支架|The ticket holder can enter first.|持票人可以先入場。|ˋholdɚ|a person who has or owns something
solar|形容詞|太陽的、太陽能的|Our house uses solar power.|我們家使用太陽能。|ˋsolɚ|using or coming from the sun
grin|動詞|咧嘴笑|He grinned at me.|他對我咧嘴一笑。|grɪn|to smile a big smile
rose|名詞|玫瑰|He gave her a red rose.|他送她一朵紅玫瑰。|roz|a flower with a sweet smell and sharp points
noun|名詞|名詞|The word "dog" is a noun.|「狗」這個字是名詞。|naʊn|a word that names a person, place, or thing
fortunate|形容詞|幸運的|I am fortunate to have good friends.|我很幸運有好朋友。|ˋfɔrtʃənɪt|having good luck
alright|形容詞|還好的、可以的|Are you alright?|你還好嗎？|ɔlˋraɪt|okay; not hurt or unhappy
lazy|形容詞|懶惰的|I feel lazy today.|我今天很懶散。|ˋlezɪ|not liking to work or make an effort
hello|感嘆詞|哈囉、你好|Hello, may I speak to Mr. Chen?|你好，請問陳先生在嗎？|həˋlo|what you say when you meet someone
hunger|名詞|飢餓|Drinking water can reduce hunger.|喝水可以減少飢餓感。|ˋhʌŋgɚ|the feeling of needing to eat food
insure|動詞|投保|I need to insure my car.|我需要幫車子投保。|ɪnˋʃʊr|to pay money to be covered if something bad happens
ashamed|形容詞|羞愧的|You have nothing to be ashamed of.|你沒有什麼好羞愧的。|əˋʃemd|feeling bad about something wrong you did
found|動詞|創立|He wants to found his own school.|他想創辦自己的學校。|faʊnd|to start an organization, company, or school
blog|名詞|部落格|She writes a blog about food.|她寫美食部落格。|blɔg|a website where someone often writes new posts
thirst|名詞|口渴|Water is the best thing for thirst.|水是最解渴的。|θɝst|need for something to drink
`;
