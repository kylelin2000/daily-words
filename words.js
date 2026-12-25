// 字表：一行一個字，依常用程度排列，每 20 行是一組。
// 每行依序是：單字|詞性|中文|例句|例句中文。單字與順序來自 NGSL 1.2；中文與例句為自行撰寫，只取最常用的一個意思。
const TEXTS = `soft|形容詞|柔軟的|This pillow is too soft for me.|這個枕頭對我來說太軟了。
row|名詞|一排、一列|We sat in the front row.|我們坐在第一排。
youth|名詞|年輕時期|He played basketball in his youth.|他年輕時打籃球。
lock|動詞|鎖上|Did you lock the door?|你有鎖門嗎？
fuel|名詞|燃料|The car is running low on fuel.|這台車快沒油了。
expectation|名詞|期望|The hotel did not meet our expectations.|這間飯店沒有達到我們的期望。
employment|名詞|就業、工作|She found full-time employment last month.|她上個月找到了全職工作。
celebrate|動詞|慶祝|How do you want to celebrate your birthday?|你想怎麼慶祝生日？
sexual|形容詞|與性有關的|The clinic gives advice on sexual health.|這間診所提供性健康方面的建議。
shoulder|名詞|肩膀|My shoulder hurts after work.|我下班後肩膀會痛。
breath|名詞|呼吸、一口氣|Take a deep breath and relax.|深呼吸，放輕鬆。
increasingly|副詞|越來越|It is increasingly hard to find parking here.|這裡越來越難找到停車位。
import|動詞|進口|We import coffee from Brazil.|我們從巴西進口咖啡。
bottle|名詞|瓶子|I always carry a bottle of water.|我總是帶著一瓶水。
ourselves|代名詞|我們自己|We painted the room ourselves.|我們自己粉刷了房間。
sheet|名詞|一張（紙）、床單|Write your name on this sheet of paper.|把你的名字寫在這張紙上。
engine|名詞|引擎|The engine makes a strange noise.|引擎發出奇怪的聲音。
cast|名詞|演員陣容|The movie has a great cast.|這部電影的演員陣容很棒。
notion|名詞|想法、觀念|I don't agree with the notion that money is everything.|我不同意「錢就是一切」這種想法。
conservative|形容詞|保守的|My parents are quite conservative about spending.|我爸媽花錢很保守。
journey|名詞|旅程|The journey took about six hours.|這趟路花了大約六小時。
opposition|名詞|反對|There was strong opposition to the plan.|這個計畫遭到強烈反對。
relief|名詞|鬆一口氣、緩解|It was a relief to hear your voice.|聽到你的聲音，我鬆了一口氣。
debt|名詞|債務|He finally paid off his debt.|他終於還清了債務。
honor|名詞|榮幸、榮譽|It is an honor to meet you.|很榮幸認識你。
outcome|名詞|結果|We are happy with the outcome of the meeting.|我們對會議的結果很滿意。
blame|動詞|責怪|Don't blame yourself for the mistake.|不要因為這個錯誤責怪自己。
explanation|名詞|解釋|Thank you for your clear explanation.|謝謝你清楚的解釋。
arise|動詞|出現、發生|Call me if any problems arise.|如果出現任何問題，打電話給我。
musical|形容詞|音樂的|Can you play any musical instruments?|你會演奏任何樂器嗎？
recover|動詞|恢復、康復|She needs a week to recover from the flu.|她需要一週才能從流感中康復。
dad|名詞|爸爸|My dad cooks better than I do.|我爸煮得比我好吃。
stretch|動詞|伸展|I stretch for five minutes every morning.|我每天早上伸展五分鐘。
declare|動詞|宣布、申報|Do you have anything to declare?|你有東西要申報嗎？（海關用語）
retire|動詞|退休|My boss plans to retire next year.|我的主管打算明年退休。
tiny|形容詞|極小的|They live in a tiny apartment.|他們住在一間很小的公寓。
careful|形容詞|小心的|Be careful, the plate is hot.|小心，盤子很燙。
suitable|形容詞|適合的|This movie is not suitable for children.|這部電影不適合兒童。
native|形容詞|母語的、本地的|English is not my native language.|英文不是我的母語。
fruit|名詞|水果|I eat fruit after lunch.|我午餐後吃水果。
analyze|動詞|分析|We need to analyze the sales numbers.|我們需要分析銷售數字。
witness|名詞|目擊者|The police are looking for a witness.|警方正在尋找目擊者。
mail|名詞|郵件|Is there any mail for me today?|今天有我的郵件嗎？
terrible|形容詞|糟糕的|The traffic was terrible this morning.|今天早上的交通很糟。
researcher|名詞|研究人員|She works as a researcher at a university.|她在大學擔任研究人員。
ordinary|形容詞|普通的|It was just an ordinary Monday.|那只是一個普通的星期一。
selection|名詞|選擇、挑選|This store has a wide selection of shoes.|這家店有很多鞋子可以選。
anywhere|副詞|任何地方|I can't find my keys anywhere.|我到處都找不到鑰匙。
mental|形容詞|心理的、精神的|Sleep is important for your mental health.|睡眠對心理健康很重要。
participant|名詞|參加者|Each participant will get a free book.|每位參加者都會得到一本免費的書。
vision|名詞|視力、願景|Reading in the dark is bad for your vision.|在暗處看書對視力不好。
personality|名詞|個性|She has a warm personality.|她的個性很溫暖。
specifically|副詞|專門地、明確地|This chair is made specifically for children.|這張椅子是專門為兒童做的。
fat|名詞|脂肪|This milk has no fat.|這種牛奶不含脂肪。
entry|名詞|進入|The sign says "No entry."|標示寫著「禁止進入」。
fellow|形容詞|同伴的、同類的|I had lunch with my fellow workers.|我和同事一起吃午餐。
chemical|名詞|化學物質|Keep these chemicals away from children.|把這些化學物質放在兒童拿不到的地方。
capture|動詞|捕捉、抓住|This photo captures the moment perfectly.|這張照片完美地捕捉了那一刻。
tip|名詞|訣竅、小費|Do you have any tips for learning English?|你有什麼學英文的訣竅嗎？
discount|名詞|折扣|Can I get a discount if I buy two?|如果買兩個，可以打折嗎？
peak|名詞|高峰、山頂|Avoid the subway during peak hours.|尖峰時間不要搭地鐵。
chairman|名詞|主席、董事長|The chairman opened the meeting.|主席宣布會議開始。
proportion|名詞|比例|A large proportion of our customers are students.|我們的顧客有很大比例是學生。
ear|名詞|耳朵|He whispered something in my ear.|他在我耳邊小聲說了一些話。
disappear|動詞|消失|My phone just disappeared from the desk.|我的手機就這樣從桌上消失了。
shout|動詞|大喊|You don't have to shout, I can hear you.|你不用大喊，我聽得到。
yard|名詞|院子|The kids are playing in the yard.|孩子們在院子裡玩。
constant|形容詞|持續不斷的|The constant noise keeps me awake.|持續不斷的噪音讓我睡不著。
significantly|副詞|明顯地、大幅地|Prices have gone up significantly this year.|今年物價大幅上漲。
hill|名詞|小山、山坡|Our school is on top of a hill.|我們學校在山坡上。
considerable|形容詞|相當多的|The project took a considerable amount of time.|這個專案花了相當多的時間。
instruction|名詞|指示、說明|Please read the instructions first.|請先閱讀說明。
intelligence|名詞|智力、智慧|Dogs show a lot of intelligence.|狗展現出很高的智力。
ideal|形容詞|理想的|This is an ideal place for a picnic.|這裡是野餐的理想地點。
folk|名詞|人們（常用 folks）|The folks in this town are friendly.|這個小鎮的人很友善。
surely|副詞|一定、想必|Surely you remember her name.|你一定記得她的名字吧。
guard|名詞|警衛|The guard asked to see my card.|警衛要求看我的證件。
cat|名詞|貓|The cat is sleeping on my chair.|貓正睡在我的椅子上。
somewhat|副詞|有點、稍微|I was somewhat surprised by his answer.|他的回答讓我有點驚訝。
kiss|動詞|親吻|She kissed her son good night.|她親了兒子，跟他說晚安。
presentation|名詞|簡報|I have to give a presentation tomorrow.|我明天要做簡報。
joint|形容詞|共同的、聯合的|It was a joint decision.|這是共同的決定。
compete|動詞|競爭|Small shops can't compete with big stores.|小商店無法和大賣場競爭。
poll|名詞|民意調查|A recent poll shows that most people agree.|最近的民調顯示，大多數人同意。
weak|形容詞|虛弱的、弱的|I still feel weak after being sick.|生病之後，我還是覺得很虛弱。
faith|名詞|信心、信仰|I have faith in you.|我對你有信心。
reduction|名詞|減少|We noticed a reduction in costs.|我們注意到成本減少了。
reserve|動詞|預訂|I'd like to reserve a table for two.|我想預訂兩個人的位子。
complaint|名詞|抱怨、投訴|We received a complaint from a customer.|我們收到一位顧客的投訴。
bore|動詞|使人厭煩|Long meetings bore me.|冗長的會議讓我很厭煩。
mission|名詞|任務、使命|Their mission is to help homeless people.|他們的使命是幫助無家可歸的人。
somehow|副詞|不知怎麼地、設法|Somehow I lost my ticket.|不知怎麼地，我把票弄丟了。
tone|名詞|語氣、音調|I didn't like his tone.|我不喜歡他的語氣。
neighborhood|名詞|鄰近地區、社區|There is a nice park in my neighborhood.|我家附近有一座不錯的公園。
passenger|名詞|乘客|All passengers must wear seat belts.|所有乘客都必須繫安全帶。
justice|名詞|正義、公平|The family is asking for justice.|這家人要求伸張正義。
phase|名詞|階段|The project is in its final phase.|這個專案在最後階段。
thin|形容詞|薄的、瘦的|This jacket is too thin for winter.|這件外套在冬天穿太薄了。
rush|動詞|趕緊、匆忙|Don't rush, we have plenty of time.|不用趕，我們時間很多。
formal|形容詞|正式的|Do I need to wear formal clothes?|我需要穿正式的服裝嗎？
religion|名詞|宗教|People of every religion are welcome here.|這裡歡迎各種宗教的人。
employer|名詞|雇主|My employer pays for the training.|我的雇主負擔訓練費用。
reject|動詞|拒絕|The bank rejected my application.|銀行拒絕了我的申請。
latter|名詞|後者|Between tea and coffee, I prefer the latter.|茶和咖啡之間，我比較喜歡後者。
plate|名詞|盤子|Put the food on a clean plate.|把食物放在乾淨的盤子上。
ban|動詞|禁止|The school banned phones in class.|學校禁止上課使用手機。
steal|動詞|偷|Someone tried to steal my bike.|有人想偷我的腳踏車。
protest|名詞|抗議|Thousands of people joined the protest.|數千人參加了抗議。
index|名詞|索引、指數|Look for the topic in the index.|在索引裡找這個主題。
sad|形容詞|難過的|The ending of the movie made me sad.|電影的結局讓我很難過。
frequently|副詞|經常|He frequently works late.|他經常工作到很晚。
circle|名詞|圓圈|The children sat in a circle.|孩子們圍成一圈坐著。
helpful|形容詞|有幫助的|Your advice was really helpful.|你的建議真的很有幫助。
command|名詞|命令、指令|The dog understands simple commands.|這隻狗聽得懂簡單的指令。
attractive|形容詞|吸引人的|The price looks attractive.|這個價格看起來很吸引人。
sick|形容詞|生病的|I stayed home because I was sick.|我因為生病待在家。
impression|名詞|印象|She made a good first impression.|她給人很好的第一印象。
unable|形容詞|無法的|I am unable to attend the meeting.|我無法出席會議。
joke|名詞|笑話、玩笑|He told a joke, but nobody laughed.|他講了一個笑話，但沒有人笑。
sky|名詞|天空|There are no clouds in the sky.|天空中沒有雲。
column|名詞|欄、專欄、柱子|Add the numbers in the first column.|把第一欄的數字加起來。
electronic|形容詞|電子的|Please turn off all electronic devices.|請關閉所有電子設備。
impose|動詞|強加、實施|The city imposed a new tax on hotels.|市政府對飯店實施新的稅。
criminal|名詞|罪犯|The police caught the criminal.|警方抓到了罪犯。
besides|副詞|而且、此外|I'm tired. Besides, it's raining.|我累了，而且正在下雨。
properly|副詞|適當地、正確地|The door doesn't close properly.|這扇門關不好。
ancient|形容詞|古老的|We visited an ancient temple.|我們參觀了一座古老的寺廟。
coast|名詞|海岸|We drove along the coast.|我們沿著海岸開車。
ill|形容詞|生病的|He has been ill for a week.|他已經病了一個星期。
kick|動詞|踢|Don't kick the back of my seat.|不要踢我的椅背。
closely|副詞|仔細地、密切地|Look closely at this picture.|仔細看這張圖。
multiple|形容詞|多個的|I have called him multiple times.|我打了很多次電話給他。
yield|動詞|產生、帶來|The study yielded surprising results.|這項研究產生了令人意外的結果。
via|介系詞|經由、透過|Please send me the file via email.|請用電子郵件把檔案寄給我。
legislation|名詞|法規、立法|New legislation protects renters.|新的法規保障租屋的人。
county|名詞|縣、郡|He grew up in a small county.|他在一個小縣長大。
unlike|介系詞|不像、和…不同|Unlike my sister, I love spicy food.|我和姊姊不同，很愛吃辣。
mobile|形容詞|行動的、可移動的|What is your mobile number?|你的手機號碼是多少？
assistant|名詞|助理|Her assistant will answer your questions.|她的助理會回答你的問題。
implement|動詞|實施、執行|We will implement the new system in May.|我們會在五月實施新系統。
chart|名詞|圖表|This chart shows our monthly sales.|這張圖表顯示我們每個月的銷售額。
attach|動詞|附上、貼上|I forgot to attach the file.|我忘了附上檔案。
hell|名詞|地獄、極糟的經歷|The last week at work was hell.|上星期的工作簡直是地獄。
everywhere|副詞|到處|I looked everywhere for my glasses.|我到處找我的眼鏡。
advise|動詞|建議|The doctor advised me to rest.|醫生建議我休息。
household|名詞|家庭、一戶|Every household has a trash bin.|每戶人家都有一個垃圾桶。
acknowledge|動詞|承認|He acknowledged that he was wrong.|他承認自己錯了。
reward|名詞|獎勵、報酬|I bought myself a cake as a reward.|我買了一個蛋糕獎勵自己。
east|名詞|東方、東邊|The sun rises in the east.|太陽從東邊升起。
hat|名詞|帽子|Wear a hat, it's sunny outside.|戴頂帽子吧，外面太陽很大。
academic|形容詞|學術的、學業的|The academic year starts in September.|學年從九月開始。
voter|名詞|選民|Many young voters support her.|許多年輕選民支持她。
meanwhile|副詞|同時、在這段時間|I'll cook. Meanwhile, you can set the table.|我來煮飯，這段時間你可以擺碗筷。
furthermore|副詞|此外、而且|The room is small. Furthermore, it is expensive.|房間很小，而且很貴。
accuse|動詞|指控|She accused him of lying.|她指控他說謊。
scientific|形容詞|科學的|There is no scientific proof of this.|這件事沒有科學證據。
wage|名詞|工資|The minimum wage will go up next year.|最低工資明年會調漲。
absence|名詞|缺席、不在|Nobody noticed my absence.|沒有人注意到我不在。
construct|動詞|建造|They plan to construct a new bridge.|他們計畫建造一座新的橋。
remark|名詞|評論、言論|His remark made everyone uncomfortable.|他的話讓大家都不自在。
`;
