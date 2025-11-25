// 一般疑问句与特殊疑问句转换练习题数据
export const questionConversionQuestions = [
  // 一般疑问句转特殊疑问句 - 询问人物
  {
    sentence: "He is a teacher. → ___ is a teacher?",
    correctAnswer: "Who",
    options: ["Who", "What", "Where", "When"],
    translation: "他是一名教师。→ 谁是一名教师？",
    explanation: "询问人物身份用 Who（谁）。一般疑问句：Is he a teacher? 特殊疑问句：Who is a teacher?"
  },
  {
    sentence: "Mary likes apples. → ___ likes apples?",
    correctAnswer: "Who",
    options: ["Who", "What", "Which", "Whose"],
    translation: "玛丽喜欢苹果。→ 谁喜欢苹果？",
    explanation: "询问主语（人）用 Who。"
  },
  {
    sentence: "Tom is reading a book. → ___ is reading a book?",
    correctAnswer: "Who",
    options: ["Who", "What", "Where", "How"],
    translation: "汤姆正在读书。→ 谁正在读书？",
    explanation: "询问正在做某事的人用 Who。"
  },
  
  // 询问事物
  {
    sentence: "This is a pen. → ___ is this?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "Which"],
    translation: "这是一支笔。→ 这是什么？",
    explanation: "询问事物用 What（什么）。"
  },
  {
    sentence: "She is reading a book. → ___ is she reading?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "她正在读书。→ 她正在读什么？",
    explanation: "询问物体（读什么）用 What。"
  },
  {
    sentence: "He likes playing football. → ___ does he like?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "Why"],
    translation: "他喜欢踢足球。→ 他喜欢什么？",
    explanation: "询问喜欢的内容用 What。"
  },
  
  // 询问地点
  {
    sentence: "She lives in Beijing. → ___ does she live?",
    correctAnswer: "Where",
    options: ["Where", "When", "What", "Who"],
    translation: "她住在北京。→ 她住在哪里？",
    explanation: "询问地点用 Where（哪里）。"
  },
  {
    sentence: "The book is on the desk. → ___ is the book?",
    correctAnswer: "Where",
    options: ["Where", "What", "When", "Who"],
    translation: "书在桌子上。→ 书在哪里？",
    explanation: "询问位置用 Where。"
  },
  {
    sentence: "They are going to the park. → ___ are they going?",
    correctAnswer: "Where",
    options: ["Where", "When", "What", "Why"],
    translation: "他们要去公园。→ 他们要去哪里？",
    explanation: "询问去的地点用 Where。"
  },
  
  // 询问时间
  {
    sentence: "He gets up at 7:00. → ___ does he get up?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "Who"],
    translation: "他7点起床。→ 他什么时候起床？",
    explanation: "询问时间用 When（什么时候）。"
  },
  {
    sentence: "The meeting is tomorrow. → ___ is the meeting?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "Who"],
    translation: "会议在明天。→ 会议在什么时候？",
    explanation: "询问会议时间用 When。"
  },
  {
    sentence: "She will arrive next week. → ___ will she arrive?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "How"],
    translation: "她下周到达。→ 她什么时候到达？",
    explanation: "询问到达时间用 When。"
  },
  
  // 询问原因
  {
    sentence: "He is late because of traffic. → ___ is he late?",
    correctAnswer: "Why",
    options: ["Why", "When", "Where", "What"],
    translation: "他因为交通而迟到了。→ 他为什么迟到？",
    explanation: "询问原因用 Why（为什么）。"
  },
  {
    sentence: "She studies hard to pass the exam. → ___ does she study hard?",
    correctAnswer: "Why",
    options: ["Why", "When", "Where", "How"],
    translation: "她努力学习是为了通过考试。→ 她为什么努力学习？",
    explanation: "询问做某事的原因用 Why。"
  },
  {
    sentence: "They are happy because they won. → ___ are they happy?",
    correctAnswer: "Why",
    options: ["Why", "When", "What", "How"],
    translation: "他们很高兴因为他们赢了。→ 他们为什么高兴？",
    explanation: "询问高兴的原因用 Why。"
  },
  
  // 询问方式
  {
    sentence: "She goes to school by bus. → ___ does she go to school?",
    correctAnswer: "How",
    options: ["How", "When", "Where", "What"],
    translation: "她坐公交车上学。→ 她怎么上学？",
    explanation: "询问方式用 How（怎么样）。"
  },
  {
    sentence: "He solved the problem easily. → ___ did he solve the problem?",
    correctAnswer: "How",
    options: ["How", "When", "Where", "Why"],
    translation: "他轻松地解决了问题。→ 他怎么解决问题的？",
    explanation: "询问解决方式用 How。"
  },
  {
    sentence: "They communicate by email. → ___ do they communicate?",
    correctAnswer: "How",
    options: ["How", "When", "Where", "What"],
    translation: "他们通过电子邮件交流。→ 他们怎么交流？",
    explanation: "询问交流方式用 How。"
  },
  
  // 询问数量
  {
    sentence: "There are five books on the desk. → ___ books are there on the desk?",
    correctAnswer: "How many",
    options: ["How many", "How much", "What", "Which"],
    translation: "桌上有五本书。→ 桌上有多少本书？",
    explanation: "询问可数名词数量用 How many（多少）。"
  },
  {
    sentence: "I have three apples. → ___ apples do you have?",
    correctAnswer: "How many",
    options: ["How many", "How much", "What", "Which"],
    translation: "我有三个苹果。→ 你有多少个苹果？",
    explanation: "询问可数名词数量用 How many。"
  },
  {
    sentence: "She drinks two cups of coffee. → ___ coffee does she drink?",
    correctAnswer: "How much",
    options: ["How much", "How many", "What", "Which"],
    translation: "她喝两杯咖啡。→ 她喝多少咖啡？",
    explanation: "询问不可数名词数量用 How much（多少）。"
  },
  
  // 询问频率
  {
    sentence: "He exercises three times a week. → ___ does he exercise?",
    correctAnswer: "How often",
    options: ["How often", "How many", "When", "What"],
    translation: "他一周锻炼三次。→ 他多久锻炼一次？",
    explanation: "询问频率用 How often（多久一次）。"
  },
  {
    sentence: "She goes shopping every Sunday. → ___ does she go shopping?",
    correctAnswer: "How often",
    options: ["How often", "When", "Where", "What"],
    translation: "她每周日去购物。→ 她多久购物一次？",
    explanation: "询问频率用 How often。"
  },
  
  // 询问距离
  {
    sentence: "It's 5 kilometers from here. → ___ is it from here?",
    correctAnswer: "How far",
    options: ["How far", "How long", "Where", "What"],
    translation: "离这里5公里。→ 离这里多远？",
    explanation: "询问距离用 How far（多远）。"
  },
  {
    sentence: "The school is 2 miles away. → ___ is the school?",
    correctAnswer: "How far",
    options: ["How far", "How long", "Where", "When"],
    translation: "学校在2英里外。→ 学校有多远？",
    explanation: "询问距离用 How far。"
  },
  
  // 询问时长
  {
    sentence: "The movie lasts two hours. → ___ does the movie last?",
    correctAnswer: "How long",
    options: ["How long", "How far", "When", "What"],
    translation: "电影持续两小时。→ 电影持续多久？",
    explanation: "询问时长用 How long（多长时间）。"
  },
  {
    sentence: "He has lived here for 5 years. → ___ has he lived here?",
    correctAnswer: "How long",
    options: ["How long", "How far", "When", "Where"],
    translation: "他在这里住了5年。→ 他在这里住了多久？",
    explanation: "询问居住时长用 How long。"
  },
  
  // 询问年龄
  {
    sentence: "She is 25 years old. → ___ is she?",
    correctAnswer: "How old",
    options: ["How old", "How many", "What", "Who"],
    translation: "她25岁。→ 她多大？",
    explanation: "询问年龄用 How old（多大）。"
  },
  
  // 询问价格
  {
    sentence: "This book costs 20 dollars. → ___ does this book cost?",
    correctAnswer: "How much",
    options: ["How much", "How many", "What", "Which"],
    translation: "这本书20美元。→ 这本书多少钱？",
    explanation: "询问价格用 How much。"
  },
  
  // 询问所属
  {
    sentence: "This is Tom's book. → ___ book is this?",
    correctAnswer: "Whose",
    options: ["Whose", "Who", "What", "Which"],
    translation: "这是汤姆的书。→ 这是谁的书？",
    explanation: "询问所属关系用 Whose（谁的）。"
  },
  {
    sentence: "The red car is mine. → ___ car is yours?",
    correctAnswer: "Which",
    options: ["Which", "What", "Whose", "Where"],
    translation: "红色的车是我的。→ 哪辆车是你的？",
    explanation: "在特定范围内选择用 Which（哪一个）。"
  },
  
  // 更多综合练习
  {
    sentence: "He is watching TV. → ___ is he watching?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "他在看电视。→ 他在看什么？",
    explanation: "询问观看的内容用 What。"
  },
  {
    sentence: "She can speak three languages. → ___ languages can she speak?",
    correctAnswer: "How many",
    options: ["How many", "How much", "What", "Which"],
    translation: "她会说三种语言。→ 她会说多少种语言？",
    explanation: "询问可数名词数量用 How many。"
  },
  {
    sentence: "They are playing in the garden. → ___ are they playing?",
    correctAnswer: "Where",
    options: ["Where", "When", "What", "Who"],
    translation: "他们在花园里玩。→ 他们在哪里玩？",
    explanation: "询问地点用 Where。"
  },
  {
    sentence: "He feels happy. → ___ does he feel?",
    correctAnswer: "How",
    options: ["How", "What", "Why", "When"],
    translation: "他感觉开心。→ 他感觉怎么样？",
    explanation: "询问感觉状态用 How。"
  },
  {
    sentence: "The weather is sunny. → ___ is the weather?",
    correctAnswer: "How",
    options: ["How", "What", "Where", "When"],
    translation: "天气晴朗。→ 天气怎么样？",
    explanation: "询问天气状况用 How 或 What，How is the weather? = What's the weather like?"
  },
  {
    sentence: "She is cooking dinner. → ___ is she cooking?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "她在做晚饭。→ 她在做什么？",
    explanation: "询问烹饪的内容用 What。"
  },
  {
    sentence: "He works in a hospital. → ___ does he work?",
    correctAnswer: "Where",
    options: ["Where", "When", "What", "How"],
    translation: "他在医院工作。→ 他在哪里工作？",
    explanation: "询问工作地点用 Where。"
  },
  {
    sentence: "The train arrives at 6 PM. → ___ does the train arrive?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "How"],
    translation: "火车下午6点到达。→ 火车什么时候到达？",
    explanation: "询问到达时间用 When。"
  },
  {
    sentence: "She learns English by watching movies. → ___ does she learn English?",
    correctAnswer: "How",
    options: ["How", "When", "Where", "What"],
    translation: "她通过看电影学英语。→ 她怎么学英语？",
    explanation: "询问学习方式用 How。"
  },
  {
    sentence: "He is my brother. → ___ is he?",
    correctAnswer: "Who",
    options: ["Who", "What", "Where", "Whose"],
    translation: "他是我哥哥。→ 他是谁？",
    explanation: "询问人物关系用 Who。"
  },
  {
    sentence: "She wants to buy a dress. → ___ does she want to buy?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "她想买一条裙子。→ 她想买什么？",
    explanation: "询问想买的东西用 What。"
  },
  {
    sentence: "They are talking about the exam. → ___ are they talking about?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "他们在谈论考试。→ 他们在谈论什么？",
    explanation: "询问谈论的内容用 What。"
  },
  {
    sentence: "He came here yesterday. → ___ did he come here?",
    correctAnswer: "When",
    options: ["When", "Where", "Why", "How"],
    translation: "他昨天来这里。→ 他什么时候来这里？",
    explanation: "询问来的时间用 When。"
  },
  {
    sentence: "She is reading because she likes books. → ___ is she reading?",
    correctAnswer: "Why",
    options: ["Why", "What", "Where", "When"],
    translation: "她在读书因为她喜欢书。→ 她为什么读书？",
    explanation: "询问原因用 Why。"
  },
  {
    sentence: "The meeting will last 3 hours. → ___ will the meeting last?",
    correctAnswer: "How long",
    options: ["How long", "How far", "When", "What"],
    translation: "会议将持续3小时。→ 会议将持续多久？",
    explanation: "询问持续时长用 How long。"
  },
  {
    sentence: "She visits her grandparents once a month. → ___ does she visit her grandparents?",
    correctAnswer: "How often",
    options: ["How often", "When", "Where", "Why"],
    translation: "她每月看望祖父母一次。→ 她多久看望祖父母一次？",
    explanation: "询问频率用 How often。"
  },
  {
    sentence: "He is tall. → ___ is he?",
    correctAnswer: "How tall",
    options: ["How tall", "How old", "What", "Who"],
    translation: "他很高。→ 他有多高？",
    explanation: "询问身高用 How tall。"
  },
  {
    sentence: "The room is very big. → ___ is the room?",
    correctAnswer: "How big",
    options: ["How big", "How many", "What", "Which"],
    translation: "房间很大。→ 房间有多大？",
    explanation: "询问大小用 How big。"
  },
  {
    sentence: "She comes from America. → ___ does she come from?",
    correctAnswer: "Where",
    options: ["Where", "When", "Who", "What"],
    translation: "她来自美国。→ 她来自哪里？",
    explanation: "询问来自哪里用 Where。"
  },
  {
    sentence: "He studies math. → ___ does he study?",
    correctAnswer: "What",
    options: ["What", "Where", "When", "Who"],
    translation: "他学习数学。→ 他学习什么？",
    explanation: "询问学习的科目用 What。"
  },
  {
    sentence: "They are my friends. → ___ are they?",
    correctAnswer: "Who",
    options: ["Who", "What", "Where", "Whose"],
    translation: "他们是我的朋友。→ 他们是谁？",
    explanation: "询问人物身份用 Who。"
  },
  {
    sentence: "She likes the blue one. → ___ one does she like?",
    correctAnswer: "Which",
    options: ["Which", "What", "Who", "Where"],
    translation: "她喜欢蓝色的那个。→ 她喜欢哪一个？",
    explanation: "在多个选项中选择用 Which。"
  },
  {
    sentence: "He is doing homework. → ___ is he doing?",
    correctAnswer: "What",
    options: ["What", "Where", "When", "Who"],
    translation: "他在做作业。→ 他在做什么？",
    explanation: "询问正在做的事情用 What。"
  },
  {
    sentence: "The party is at 8 o'clock. → ___ is the party?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "Who"],
    translation: "派对在8点。→ 派对什么时候？",
    explanation: "询问时间用 When。"
  },
  {
    sentence: "She will stay for a week. → ___ will she stay?",
    correctAnswer: "How long",
    options: ["How long", "How far", "When", "Where"],
    translation: "她将待一周。→ 她将待多久？",
    explanation: "询问停留时长用 How long。"
  },
  {
    sentence: "He runs very fast. → ___ does he run?",
    correctAnswer: "How",
    options: ["How", "What", "Where", "When"],
    translation: "他跑得很快。→ 他跑得怎么样？",
    explanation: "询问程度或方式用 How。"
  },
  {
    sentence: "This is her pen. → ___ pen is this?",
    correctAnswer: "Whose",
    options: ["Whose", "Who", "What", "Which"],
    translation: "这是她的笔。→ 这是谁的笔？",
    explanation: "询问所属用 Whose。"
  },
  {
    sentence: "She teaches English. → ___ does she teach?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "她教英语。→ 她教什么？",
    explanation: "询问教授的科目用 What。"
  },
  {
    sentence: "They go swimming on weekends. → ___ do they go swimming?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "How"],
    translation: "他们周末去游泳。→ 他们什么时候去游泳？",
    explanation: "询问时间用 When。"
  },
  {
    sentence: "He is sad because he failed. → ___ is he sad?",
    correctAnswer: "Why",
    options: ["Why", "When", "What", "How"],
    translation: "他很伤心因为他失败了。→ 他为什么伤心？",
    explanation: "询问原因用 Why。"
  },
  {
    sentence: "She has two cats. → ___ cats does she have?",
    correctAnswer: "How many",
    options: ["How many", "How much", "What", "Which"],
    translation: "她有两只猫。→ 她有多少只猫？",
    explanation: "询问可数名词数量用 How many。"
  },
  {
    sentence: "The book is interesting. → ___ is the book?",
    correctAnswer: "How",
    options: ["How", "What", "Where", "When"],
    translation: "这本书很有趣。→ 这本书怎么样？",
    explanation: "询问评价或状态用 How。"
  },
  {
    sentence: "He walked to school. → ___ did he go to school?",
    correctAnswer: "How",
    options: ["How", "When", "Where", "What"],
    translation: "他走路去学校。→ 他怎么去学校？",
    explanation: "询问交通方式用 How。"
  },
  {
    sentence: "She will leave tomorrow morning. → ___ will she leave?",
    correctAnswer: "When",
    options: ["When", "Where", "Why", "How"],
    translation: "她明天早上离开。→ 她什么时候离开？",
    explanation: "询问时间用 When。"
  },
  {
    sentence: "They are playing football. → ___ are they playing?",
    correctAnswer: "What",
    options: ["What", "Where", "When", "Who"],
    translation: "他们在踢足球。→ 他们在玩什么？",
    explanation: "询问玩的内容用 What。"
  },
  {
    sentence: "The store is on Main Street. → ___ is the store?",
    correctAnswer: "Where",
    options: ["Where", "When", "What", "How"],
    translation: "商店在主街上。→ 商店在哪里？",
    explanation: "询问地点用 Where。"
  },
  {
    sentence: "He weighs 70 kilograms. → ___ does he weigh?",
    correctAnswer: "How much",
    options: ["How much", "How many", "What", "How"],
    translation: "他体重70公斤。→ 他体重多少？",
    explanation: "询问体重用 How much。"
  },
  {
    sentence: "She is wearing a red dress. → ___ is she wearing?",
    correctAnswer: "What",
    options: ["What", "Which", "Who", "Where"],
    translation: "她穿着红裙子。→ 她穿着什么？",
    explanation: "询问穿着的衣物用 What。"
  },
  {
    sentence: "He met her at the station. → ___ did he meet her?",
    correctAnswer: "Where",
    options: ["Where", "When", "Who", "What"],
    translation: "他在车站遇见她。→ 他在哪里遇见她？",
    explanation: "询问地点用 Where。"
  },
  {
    sentence: "The concert starts at 7:30. → ___ does the concert start?",
    correctAnswer: "When",
    options: ["When", "Where", "What", "How"],
    translation: "音乐会7:30开始。→ 音乐会什么时候开始？",
    explanation: "询问开始时间用 When。"
  },
  {
    sentence: "She speaks loudly. → ___ does she speak?",
    correctAnswer: "How",
    options: ["How", "What", "Where", "When"],
    translation: "她说话声音大。→ 她怎么说话？",
    explanation: "询问说话方式用 How。"
  },
  {
    sentence: "He is looking for his keys. → ___ is he looking for?",
    correctAnswer: "What",
    options: ["What", "Who", "Where", "When"],
    translation: "他在找他的钥匙。→ 他在找什么？",
    explanation: "询问寻找的物品用 What。"
  },
  {
    sentence: "She drinks milk every day. → ___ does she drink every day?",
    correctAnswer: "What",
    options: ["What", "When", "Where", "How"],
    translation: "她每天喝牛奶。→ 她每天喝什么？",
    explanation: "询问喝的东西用 What。"
  },
  {
    sentence: "They live in a big house. → ___ do they live in?",
    correctAnswer: "What",
    options: ["What", "Where", "When", "Who"],
    translation: "他们住在大房子里。→ 他们住在什么样的房子？",
    explanation: "询问房子类型用 What。"
  },
  {
    sentence: "He chose the red shirt. → ___ shirt did he choose?",
    correctAnswer: "Which",
    options: ["Which", "What", "Whose", "Where"],
    translation: "他选了红衬衫。→ 他选了哪件衬衫？",
    explanation: "在特定范围内选择用 Which。"
  },
  {
    sentence: "She exercises every morning. → ___ does she exercise?",
    correctAnswer: "When",
    options: ["When", "Where", "How", "What"],
    translation: "她每天早上锻炼。→ 她什么时候锻炼？",
    explanation: "询问锻炼时间用 When。"
  },
  {
    sentence: "The trip costs 500 dollars. → ___ does the trip cost?",
    correctAnswer: "How much",
    options: ["How much", "How many", "What", "Which"],
    translation: "旅行花费500美元。→ 旅行花费多少？",
    explanation: "询问价格用 How much。"
  },
  {
    sentence: "He is angry because of the noise. → ___ is he angry?",
    correctAnswer: "Why",
    options: ["Why", "When", "What", "How"],
    translation: "他因为噪音而生气。→ 他为什么生气？",
    explanation: "询问原因用 Why。"
  },
  {
    sentence: "She has been waiting for 2 hours. → ___ has she been waiting?",
    correctAnswer: "How long",
    options: ["How long", "How far", "When", "What"],
    translation: "她已经等了2小时。→ 她等了多久？",
    explanation: "询问等待时长用 How long。"
  },
  {
    sentence: "They play tennis twice a week. → ___ do they play tennis?",
    correctAnswer: "How often",
    options: ["How often", "When", "Where", "What"],
    translation: "他们一周打两次网球。→ 他们多久打一次网球？",
    explanation: "询问频率用 How often。"
  },
  {
    sentence: "The building is 100 meters tall. → ___ is the building?",
    correctAnswer: "How tall",
    options: ["How tall", "How old", "What", "Which"],
    translation: "这栋楼100米高。→ 这栋楼有多高？",
    explanation: "询问高度用 How tall。"
  },
  {
    sentence: "He solved it by using a calculator. → ___ did he solve it?",
    correctAnswer: "How",
    options: ["How", "What", "When", "Where"],
    translation: "他用计算器解决了它。→ 他怎么解决的？",
    explanation: "询问解决方法用 How。"
  },
  {
    sentence: "She moved here last year. → ___ did she move here?",
    correctAnswer: "When",
    options: ["When", "Where", "Why", "How"],
    translation: "她去年搬到这里。→ 她什么时候搬到这里？",
    explanation: "询问搬家时间用 When。"
  },
  {
    sentence: "They are celebrating his birthday. → ___ are they celebrating?",
    correctAnswer: "What",
    options: ["What", "When", "Where", "Who"],
    translation: "他们在庆祝他的生日。→ 他们在庆祝什么？",
    explanation: "询问庆祝的内容用 What。"
  },
  {
    sentence: "He can swim across the river. → ___ can he swim?",
    correctAnswer: "How far",
    options: ["How far", "How long", "Where", "What"],
    translation: "他能游过河。→ 他能游多远？",
    explanation: "询问距离用 How far。"
  },
  {
    sentence: "She feels tired. → ___ does she feel?",
    correctAnswer: "How",
    options: ["How", "What", "Why", "When"],
    translation: "她感觉累。→ 她感觉怎么样？",
    explanation: "询问感觉用 How。"
  },
  {
    sentence: "The bag belongs to Mary. → ___ does the bag belong to?",
    correctAnswer: "Who",
    options: ["Who", "Whose", "What", "Where"],
    translation: "这个包属于玛丽。→ 这个包属于谁？",
    explanation: "询问所属的人用 Who（belong to 后接人）。"
  },
  {
    sentence: "He is preparing for the test. → ___ is he preparing for?",
    correctAnswer: "What",
    options: ["What", "When", "Where", "Who"],
    translation: "他在准备考试。→ 他在准备什么？",
    explanation: "询问准备的内容用 What。"
  }
]

// 生成带完整选项的题目
export const generateQuestionConversionQuestions = () => {
  return questionConversionQuestions.map((q, index) => ({
    id: index + 1,
    sentence: q.sentence,
    correctAnswer: q.correctAnswer,
    translation: q.translation,
    explanation: q.explanation,
    options: q.options,
    selectedAnswer: null,
    showResult: false,
    isCorrect: false,
    status: 'unanswered'
  }))
}
