// 肯定句变特殊疑问句练习题数据
export const statementToQuestionData = [
  // 询问人物 - Who
  {
    statement: "<u>Tom</u> is a doctor.",
    underlinedPart: "Tom",
    questionOptions: ["Who is a doctor?", "What is a doctor?", "Where is Tom?", "When is Tom a doctor?"],
    correctAnswer: "Who is a doctor?",
    translation: "汤姆是一名医生。→ 谁是一名医生？",
    explanation: "对人物主语'Tom'提问用 Who（谁）。句型：Who + be动词 + 表语？"
  },
  {
    statement: "<u>My sister</u> likes reading books.",
    underlinedPart: "My sister",
    questionOptions: ["Who likes reading books?", "What does your sister like?", "Where does your sister read?", "When does your sister read?"],
    correctAnswer: "Who likes reading books?",
    translation: "我妹妹喜欢读书。→ 谁喜欢读书？",
    explanation: "对人物主语'My sister'提问用 Who。句型：Who + 动词 + 其他？"
  },
  {
    statement: "<u>The teacher</u> is explaining the lesson.",
    underlinedPart: "The teacher",
    questionOptions: ["Who is explaining the lesson?", "What is the teacher doing?", "Where is the teacher?", "How is the teacher?"],
    correctAnswer: "Who is explaining the lesson?",
    translation: "老师正在讲解课程。→ 谁正在讲解课程？",
    explanation: "对人物主语提问用 Who。"
  },
  {
    statement: "<u>Jack and Mary</u> are playing basketball.",
    underlinedPart: "Jack and Mary",
    questionOptions: ["Who are playing basketball?", "What are Jack and Mary doing?", "Where are they playing?", "When are they playing?"],
    correctAnswer: "Who are playing basketball?",
    translation: "杰克和玛丽在打篮球。→ 谁在打篮球？",
    explanation: "对复数人物主语提问用 Who，be动词用are。"
  },
  {
    statement: "<u>My father</u> drives me to school every day.",
    underlinedPart: "My father",
    questionOptions: ["Who drives you to school every day?", "What does your father do?", "Where does your father drive?", "When does your father drive?"],
    correctAnswer: "Who drives you to school every day?",
    translation: "我爸爸每天开车送我上学。→ 谁每天开车送你上学？",
    explanation: "对人物主语提问用 Who。"
  },

  // 询问事物 - What
  {
    statement: "This is <u>a pencil</u>.",
    underlinedPart: "a pencil",
    questionOptions: ["What is this?", "Who is this?", "Where is this?", "When is this?"],
    correctAnswer: "What is this?",
    translation: "这是一支铅笔。→ 这是什么？",
    explanation: "对事物'a pencil'提问用 What（什么）。句型：What + be动词 + 主语？"
  },
  {
    statement: "She is reading <u>a magazine</u>.",
    underlinedPart: "a magazine",
    questionOptions: ["What is she reading?", "Who is reading?", "Where is she reading?", "When is she reading?"],
    correctAnswer: "What is she reading?",
    translation: "她正在读一本杂志。→ 她正在读什么？",
    explanation: "对物体宾语'a magazine'提问用 What。"
  },
  {
    statement: "He wants to buy <u>a new car</u>.",
    underlinedPart: "a new car",
    questionOptions: ["What does he want to buy?", "Who wants to buy a car?", "Where does he want to buy?", "When does he want to buy?"],
    correctAnswer: "What does he want to buy?",
    translation: "他想买一辆新车。→ 他想买什么？",
    explanation: "对宾语'a new car'提问用 What。"
  },
  {
    statement: "They are doing <u>homework</u>.",
    underlinedPart: "homework",
    questionOptions: ["What are they doing?", "Who are doing homework?", "Where are they doing?", "When are they doing?"],
    correctAnswer: "What are they doing?",
    translation: "他们正在做作业。→ 他们正在做什么？",
    explanation: "对正在做的事情'homework'提问用 What。"
  },
  {
    statement: "I like <u>playing tennis</u>.",
    underlinedPart: "playing tennis",
    questionOptions: ["What do you like?", "Who likes playing tennis?", "Where do you play tennis?", "When do you play tennis?"],
    correctAnswer: "What do you like?",
    translation: "我喜欢打网球。→ 你喜欢什么？",
    explanation: "对喜欢的活动'playing tennis'提问用 What。"
  },

  // 询问地点 - Where
  {
    statement: "She lives <u>in Beijing</u>.",
    underlinedPart: "in Beijing",
    questionOptions: ["Where does she live?", "Who lives in Beijing?", "What does she do?", "When does she live?"],
    correctAnswer: "Where does she live?",
    translation: "她住在北京。→ 她住在哪里？",
    explanation: "对地点'in Beijing'提问用 Where（哪里）。句型：Where + 助动词 + 主语 + 动词？"
  },
  {
    statement: "The book is <u>on the desk</u>.",
    underlinedPart: "on the desk",
    questionOptions: ["Where is the book?", "What is on the desk?", "Who has the book?", "When is the book there?"],
    correctAnswer: "Where is the book?",
    translation: "书在桌子上。→ 书在哪里？",
    explanation: "对位置'on the desk'提问用 Where。"
  },
  {
    statement: "They are going <u>to the park</u>.",
    underlinedPart: "to the park",
    questionOptions: ["Where are they going?", "Who are going to the park?", "What are they doing?", "When are they going?"],
    correctAnswer: "Where are they going?",
    translation: "他们要去公园。→ 他们要去哪里？",
    explanation: "对目的地'to the park'提问用 Where。"
  },
  {
    statement: "He works <u>in a hospital</u>.",
    underlinedPart: "in a hospital",
    questionOptions: ["Where does he work?", "Who works in a hospital?", "What does he do?", "When does he work?"],
    correctAnswer: "Where does he work?",
    translation: "他在医院工作。→ 他在哪里工作？",
    explanation: "对工作地点'in a hospital'提问用 Where。"
  },
  {
    statement: "My keys are <u>in my pocket</u>.",
    underlinedPart: "in my pocket",
    questionOptions: ["Where are your keys?", "What are in your pocket?", "Who has the keys?", "When are your keys there?"],
    correctAnswer: "Where are your keys?",
    translation: "我的钥匙在我口袋里。→ 你的钥匙在哪里？",
    explanation: "对位置提问用 Where。"
  },

  // 询问时间 - When
  {
    statement: "He gets up <u>at 7 o'clock</u>.",
    underlinedPart: "at 7 o'clock",
    questionOptions: ["When does he get up?", "Who gets up at 7?", "What time is it?", "Where does he get up?"],
    correctAnswer: "When does he get up?",
    translation: "他7点起床。→ 他什么时候起床？",
    explanation: "对时间'at 7 o'clock'提问用 When（什么时候）。句型：When + 助动词 + 主语 + 动词？"
  },
  {
    statement: "The meeting is <u>tomorrow</u>.",
    underlinedPart: "tomorrow",
    questionOptions: ["When is the meeting?", "What is tomorrow?", "Where is the meeting?", "Who is in the meeting?"],
    correctAnswer: "When is the meeting?",
    translation: "会议在明天。→ 会议在什么时候？",
    explanation: "对时间'tomorrow'提问用 When。"
  },
  {
    statement: "She will arrive <u>next week</u>.",
    underlinedPart: "next week",
    questionOptions: ["When will she arrive?", "Who will arrive next week?", "Where will she arrive?", "What will she do?"],
    correctAnswer: "When will she arrive?",
    translation: "她下周到达。→ 她什么时候到达？",
    explanation: "对时间'next week'提问用 When。"
  },
  {
    statement: "They go swimming <u>on weekends</u>.",
    underlinedPart: "on weekends",
    questionOptions: ["When do they go swimming?", "Where do they go swimming?", "Who goes swimming?", "What do they do?"],
    correctAnswer: "When do they go swimming?",
    translation: "他们周末去游泳。→ 他们什么时候去游泳？",
    explanation: "对时间'on weekends'提问用 When。"
  },
  {
    statement: "I visited my grandparents <u>last Sunday</u>.",
    underlinedPart: "last Sunday",
    questionOptions: ["When did you visit your grandparents?", "Who did you visit?", "Where did you visit?", "What did you do?"],
    correctAnswer: "When did you visit your grandparents?",
    translation: "我上周日看望了祖父母。→ 你什么时候看望祖父母？",
    explanation: "对过去时间'last Sunday'提问用 When，助动词用did。"
  },

  // 询问原因 - Why
  {
    statement: "He is late <u>because of traffic</u>.",
    underlinedPart: "because of traffic",
    questionOptions: ["Why is he late?", "Who is late?", "When is he late?", "Where is he?"],
    correctAnswer: "Why is he late?",
    translation: "他因为交通而迟到了。→ 他为什么迟到？",
    explanation: "对原因'because of traffic'提问用 Why（为什么）。句型：Why + be动词/助动词 + 主语...？"
  },
  {
    statement: "She studies hard <u>to pass the exam</u>.",
    underlinedPart: "to pass the exam",
    questionOptions: ["Why does she study hard?", "Who studies hard?", "What does she study?", "When does she study?"],
    correctAnswer: "Why does she study hard?",
    translation: "她努力学习是为了通过考试。→ 她为什么努力学习？",
    explanation: "对目的/原因'to pass the exam'提问用 Why。"
  },
  {
    statement: "They are happy <u>because they won the game</u>.",
    underlinedPart: "because they won the game",
    questionOptions: ["Why are they happy?", "Who are happy?", "When are they happy?", "What did they win?"],
    correctAnswer: "Why are they happy?",
    translation: "他们很高兴因为他们赢了比赛。→ 他们为什么高兴？",
    explanation: "对原因提问用 Why。"
  },
  {
    statement: "I didn't go to school <u>because I was sick</u>.",
    underlinedPart: "because I was sick",
    questionOptions: ["Why didn't you go to school?", "Who didn't go to school?", "When didn't you go?", "Where didn't you go?"],
    correctAnswer: "Why didn't you go to school?",
    translation: "我没去上学因为我生病了。→ 你为什么没去上学？",
    explanation: "对原因提问用 Why，否定句用didn't。"
  },
  {
    statement: "She is crying <u>because she lost her toy</u>.",
    underlinedPart: "because she lost her toy",
    questionOptions: ["Why is she crying?", "Who is crying?", "What is she doing?", "When is she crying?"],
    correctAnswer: "Why is she crying?",
    translation: "她在哭因为她弄丢了玩具。→ 她为什么在哭？",
    explanation: "对原因提问用 Why。"
  },

  // 询问方式 - How
  {
    statement: "She goes to school <u>by bus</u>.",
    underlinedPart: "by bus",
    questionOptions: ["How does she go to school?", "When does she go to school?", "Where does she go?", "Who goes to school?"],
    correctAnswer: "How does she go to school?",
    translation: "她坐公交车上学。→ 她怎么上学？",
    explanation: "对方式'by bus'提问用 How（怎么样）。句型：How + 助动词 + 主语 + 动词？"
  },
  {
    statement: "He solved the problem <u>easily</u>.",
    underlinedPart: "easily",
    questionOptions: ["How did he solve the problem?", "What did he solve?", "When did he solve it?", "Who solved the problem?"],
    correctAnswer: "How did he solve the problem?",
    translation: "他轻松地解决了问题。→ 他怎么解决问题的？",
    explanation: "对方式状语'easily'提问用 How。"
  },
  {
    statement: "They communicate <u>by email</u>.",
    underlinedPart: "by email",
    questionOptions: ["How do they communicate?", "Who communicates by email?", "What do they communicate?", "When do they communicate?"],
    correctAnswer: "How do they communicate?",
    translation: "他们通过电子邮件交流。→ 他们怎么交流？",
    explanation: "对交流方式提问用 How。"
  },
  {
    statement: "She feels <u>happy</u>.",
    underlinedPart: "happy",
    questionOptions: ["How does she feel?", "Who feels happy?", "What does she feel?", "When does she feel happy?"],
    correctAnswer: "How does she feel?",
    translation: "她感觉开心。→ 她感觉怎么样？",
    explanation: "对感觉状态'happy'提问用 How。"
  },
  {
    statement: "The weather is <u>sunny</u>.",
    underlinedPart: "sunny",
    questionOptions: ["How is the weather?", "What is the weather?", "When is it sunny?", "Where is it sunny?"],
    correctAnswer: "How is the weather?",
    translation: "天气晴朗。→ 天气怎么样？",
    explanation: "询问天气状况用 How is the weather? 或 What's the weather like?"
  },

  // 询问数量 - How many/How much
  {
    statement: "There are <u>five books</u> on the desk.",
    underlinedPart: "five books",
    questionOptions: ["How many books are there on the desk?", "What are on the desk?", "Where are the books?", "Who has five books?"],
    correctAnswer: "How many books are there on the desk?",
    translation: "桌上有五本书。→ 桌上有多少本书？",
    explanation: "对可数名词数量'five books'提问用 How many（多少）。句型：How many + 名词复数 + are there...？"
  },
  {
    statement: "I have <u>three apples</u>.",
    underlinedPart: "three apples",
    questionOptions: ["How many apples do you have?", "What do you have?", "Who has three apples?", "Where are the apples?"],
    correctAnswer: "How many apples do you have?",
    translation: "我有三个苹果。→ 你有多少个苹果？",
    explanation: "对可数名词数量提问用 How many。"
  },
  {
    statement: "She drinks <u>two cups of coffee</u> every day.",
    underlinedPart: "two cups of coffee",
    questionOptions: ["How much coffee does she drink every day?", "What does she drink?", "When does she drink coffee?", "Who drinks coffee?"],
    correctAnswer: "How much coffee does she drink every day?",
    translation: "她每天喝两杯咖啡。→ 她每天喝多少咖啡？",
    explanation: "对不可数名词数量'coffee'提问用 How much（多少）。"
  },
  {
    statement: "He has <u>a lot of money</u>.",
    underlinedPart: "a lot of money",
    questionOptions: ["How much money does he have?", "What does he have?", "Who has money?", "Where is the money?"],
    correctAnswer: "How much money does he have?",
    translation: "他有很多钱。→ 他有多少钱？",
    explanation: "对不可数名词'money'的数量提问用 How much。"
  },
  {
    statement: "There are <u>twenty students</u> in the classroom.",
    underlinedPart: "twenty students",
    questionOptions: ["How many students are there in the classroom?", "Who are in the classroom?", "What are in the classroom?", "Where are the students?"],
    correctAnswer: "How many students are there in the classroom?",
    translation: "教室里有二十个学生。→ 教室里有多少学生？",
    explanation: "对可数名词数量提问用 How many。"
  },

  // 询问频率 - How often
  {
    statement: "He exercises <u>three times a week</u>.",
    underlinedPart: "three times a week",
    questionOptions: ["How often does he exercise?", "When does he exercise?", "What does he do?", "Who exercises?"],
    correctAnswer: "How often does he exercise?",
    translation: "他一周锻炼三次。→ 他多久锻炼一次？",
    explanation: "对频率'three times a week'提问用 How often（多久一次）。"
  },
  {
    statement: "She goes shopping <u>every Sunday</u>.",
    underlinedPart: "every Sunday",
    questionOptions: ["How often does she go shopping?", "When does she go shopping?", "Where does she go?", "Who goes shopping?"],
    correctAnswer: "How often does she go shopping?",
    translation: "她每周日去购物。→ 她多久购物一次？",
    explanation: "对频率'every Sunday'提问用 How often。"
  },
  {
    statement: "They have a meeting <u>once a month</u>.",
    underlinedPart: "once a month",
    questionOptions: ["How often do they have a meeting?", "When do they have a meeting?", "What do they have?", "Who has a meeting?"],
    correctAnswer: "How often do they have a meeting?",
    translation: "他们每月开一次会。→ 他们多久开一次会？",
    explanation: "对频率提问用 How often。"
  },
  {
    statement: "I visit my grandparents <u>twice a year</u>.",
    underlinedPart: "twice a year",
    questionOptions: ["How often do you visit your grandparents?", "When do you visit them?", "Who do you visit?", "Where do you visit?"],
    correctAnswer: "How often do you visit your grandparents?",
    translation: "我一年看望祖父母两次。→ 你多久看望祖父母一次？",
    explanation: "对频率提问用 How often。"
  },
  {
    statement: "She watches TV <u>every evening</u>.",
    underlinedPart: "every evening",
    questionOptions: ["How often does she watch TV?", "When does she watch TV?", "What does she watch?", "Who watches TV?"],
    correctAnswer: "How often does she watch TV?",
    translation: "她每晚看电视。→ 她多久看一次电视？",
    explanation: "对频率提问用 How often。"
  },

  // 询问距离 - How far
  {
    statement: "It's <u>5 kilometers</u> from here.",
    underlinedPart: "5 kilometers",
    questionOptions: ["How far is it from here?", "How long is it?", "What is it?", "Where is it?"],
    correctAnswer: "How far is it from here?",
    translation: "离这里5公里。→ 离这里多远？",
    explanation: "对距离'5 kilometers'提问用 How far（多远）。"
  },
  {
    statement: "The school is <u>2 miles</u> away.",
    underlinedPart: "2 miles",
    questionOptions: ["How far is the school?", "How long is it?", "Where is the school?", "What is 2 miles away?"],
    correctAnswer: "How far is the school?",
    translation: "学校在2英里外。→ 学校有多远？",
    explanation: "对距离提问用 How far。"
  },
  {
    statement: "My home is <u>10 minutes' walk</u> from the station.",
    underlinedPart: "10 minutes' walk",
    questionOptions: ["How far is your home from the station?", "How long does it take?", "Where is your home?", "When do you walk?"],
    correctAnswer: "How far is your home from the station?",
    translation: "我家离车站步行10分钟。→ 你家离车站多远？",
    explanation: "对距离提问用 How far。"
  },

  // 询问时长 - How long
  {
    statement: "The movie lasts <u>two hours</u>.",
    underlinedPart: "two hours",
    questionOptions: ["How long does the movie last?", "How far is the movie?", "When is the movie?", "What lasts two hours?"],
    correctAnswer: "How long does the movie last?",
    translation: "电影持续两小时。→ 电影持续多久？",
    explanation: "对时长'two hours'提问用 How long（多长时间）。"
  },
  {
    statement: "He has lived here <u>for 5 years</u>.",
    underlinedPart: "for 5 years",
    questionOptions: ["How long has he lived here?", "When did he live here?", "Where has he lived?", "Who has lived here?"],
    correctAnswer: "How long has he lived here?",
    translation: "他在这里住了5年。→ 他在这里住了多久？",
    explanation: "对居住时长'for 5 years'提问用 How long。"
  },
  {
    statement: "The meeting will last <u>for 3 hours</u>.",
    underlinedPart: "for 3 hours",
    questionOptions: ["How long will the meeting last?", "When will the meeting last?", "What will last 3 hours?", "Who will attend the meeting?"],
    correctAnswer: "How long will the meeting last?",
    translation: "会议将持续3小时。→ 会议将持续多久？",
    explanation: "对持续时长提问用 How long。"
  },
  {
    statement: "I have been waiting <u>for 30 minutes</u>.",
    underlinedPart: "for 30 minutes",
    questionOptions: ["How long have you been waiting?", "When have you been waiting?", "Who has been waiting?", "What have you been doing?"],
    correctAnswer: "How long have you been waiting?",
    translation: "我已经等了30分钟。→ 你等了多久？",
    explanation: "对等待时长提问用 How long。"
  },

  // 询问年龄 - How old
  {
    statement: "She is <u>25 years old</u>.",
    underlinedPart: "25 years old",
    questionOptions: ["How old is she?", "How many years is she?", "Who is 25?", "When is she 25?"],
    correctAnswer: "How old is she?",
    translation: "她25岁。→ 她多大？",
    explanation: "对年龄'25 years old'提问用 How old（多大）。"
  },
  {
    statement: "My son is <u>10 years old</u>.",
    underlinedPart: "10 years old",
    questionOptions: ["How old is your son?", "How many is your son?", "Who is 10?", "What is 10 years old?"],
    correctAnswer: "How old is your son?",
    translation: "我儿子10岁。→ 你儿子多大？",
    explanation: "对年龄提问用 How old。"
  },
  {
    statement: "The building is <u>50 years old</u>.",
    underlinedPart: "50 years old",
    questionOptions: ["How old is the building?", "How long is the building?", "When was the building built?", "What is 50 years old?"],
    correctAnswer: "How old is the building?",
    translation: "这栋楼有50年历史了。→ 这栋楼有多久历史？",
    explanation: "对建筑年龄提问用 How old。"
  },

  // 询问价格 - How much
  {
    statement: "This book costs <u>20 dollars</u>.",
    underlinedPart: "20 dollars",
    questionOptions: ["How much does this book cost?", "How many does it cost?", "What costs 20 dollars?", "Who bought the book?"],
    correctAnswer: "How much does this book cost?",
    translation: "这本书20美元。→ 这本书多少钱？",
    explanation: "对价格'20 dollars'提问用 How much。"
  },
  {
    statement: "The dress is <u>$50</u>.",
    underlinedPart: "$50",
    questionOptions: ["How much is the dress?", "How many is the dress?", "What is $50?", "Where is the dress?"],
    correctAnswer: "How much is the dress?",
    translation: "这条裙子50美元。→ 这条裙子多少钱？",
    explanation: "询问价格用 How much。"
  },
  {
    statement: "I paid <u>100 yuan</u> for the shoes.",
    underlinedPart: "100 yuan",
    questionOptions: ["How much did you pay for the shoes?", "How many did you pay?", "What did you pay?", "Who paid 100 yuan?"],
    correctAnswer: "How much did you pay for the shoes?",
    translation: "我花100元买了这双鞋。→ 你花多少钱买鞋？",
    explanation: "对价格提问用 How much。"
  },

  // 询问所属 - Whose
  {
    statement: "This is <u>Tom's</u> book.",
    underlinedPart: "Tom's",
    questionOptions: ["Whose book is this?", "Who has the book?", "What is this?", "Where is the book?"],
    correctAnswer: "Whose book is this?",
    translation: "这是汤姆的书。→ 这是谁的书？",
    explanation: "对所属关系'Tom's'提问用 Whose（谁的）。句型：Whose + 名词 + be动词...？"
  },
  {
    statement: "The red car is <u>mine</u>.",
    underlinedPart: "mine",
    questionOptions: ["Whose is the red car?", "Who has a red car?", "What is red?", "Where is the car?"],
    correctAnswer: "Whose is the red car?",
    translation: "红色的车是我的。→ 红色的车是谁的？",
    explanation: "对所属提问用 Whose。"
  },
  {
    statement: "These are <u>Mary's</u> shoes.",
    underlinedPart: "Mary's",
    questionOptions: ["Whose shoes are these?", "Who has shoes?", "What are these?", "Where are the shoes?"],
    correctAnswer: "Whose shoes are these?",
    translation: "这些是玛丽的鞋。→ 这些是谁的鞋？",
    explanation: "对所属提问用 Whose。"
  },

  // 询问选择 - Which
  {
    statement: "I like <u>the blue one</u>.",
    underlinedPart: "the blue one",
    questionOptions: ["Which one do you like?", "What do you like?", "Who likes the blue one?", "Where is the blue one?"],
    correctAnswer: "Which one do you like?",
    translation: "我喜欢蓝色的那个。→ 你喜欢哪一个？",
    explanation: "在特定范围内选择用 Which（哪一个）。"
  },
  {
    statement: "She chose <u>the red dress</u>.",
    underlinedPart: "the red dress",
    questionOptions: ["Which dress did she choose?", "What did she choose?", "Who chose the dress?", "When did she choose?"],
    correctAnswer: "Which dress did she choose?",
    translation: "她选了红裙子。→ 她选了哪条裙子？",
    explanation: "在多个选项中选择用 Which。"
  },
  {
    statement: "He prefers <u>the first option</u>.",
    underlinedPart: "the first option",
    questionOptions: ["Which option does he prefer?", "What does he prefer?", "Who prefers it?", "Why does he prefer it?"],
    correctAnswer: "Which option does he prefer?",
    translation: "他更喜欢第一个选项。→ 他更喜欢哪个选项？",
    explanation: "对特定选择提问用 Which。"
  },

  // 综合练习
  {
    statement: "He is doing <u>his homework</u>.",
    underlinedPart: "his homework",
    questionOptions: ["What is he doing?", "Who is doing homework?", "Where is he doing?", "When is he doing?"],
    correctAnswer: "What is he doing?",
    translation: "他在做作业。→ 他在做什么？",
    explanation: "对正在做的事情提问用 What。"
  },
  {
    statement: "The party is <u>at 8 o'clock</u>.",
    underlinedPart: "at 8 o'clock",
    questionOptions: ["When is the party?", "Where is the party?", "What is at 8 o'clock?", "Who is at the party?"],
    correctAnswer: "When is the party?",
    translation: "派对在8点。→ 派对什么时候？",
    explanation: "对时间提问用 When。"
  },
  {
    statement: "She will stay <u>for a week</u>.",
    underlinedPart: "for a week",
    questionOptions: ["How long will she stay?", "When will she stay?", "Where will she stay?", "Who will stay?"],
    correctAnswer: "How long will she stay?",
    translation: "她将待一周。→ 她将待多久？",
    explanation: "对停留时长提问用 How long。"
  },
  {
    statement: "He runs <u>very fast</u>.",
    underlinedPart: "very fast",
    questionOptions: ["How does he run?", "What does he do?", "When does he run?", "Who runs fast?"],
    correctAnswer: "How does he run?",
    translation: "他跑得很快。→ 他跑得怎么样？",
    explanation: "对程度或方式提问用 How。"
  },
  {
    statement: "She teaches <u>English</u>.",
    underlinedPart: "English",
    questionOptions: ["What does she teach?", "Who teaches English?", "Where does she teach?", "When does she teach?"],
    correctAnswer: "What does she teach?",
    translation: "她教英语。→ 她教什么？",
    explanation: "对教授的科目提问用 What。"
  },
  {
    statement: "They go swimming <u>on weekends</u>.",
    underlinedPart: "on weekends",
    questionOptions: ["When do they go swimming?", "Where do they go swimming?", "What do they do?", "Who goes swimming?"],
    correctAnswer: "When do they go swimming?",
    translation: "他们周末去游泳。→ 他们什么时候去游泳？",
    explanation: "对时间提问用 When。"
  },
  {
    statement: "He is sad <u>because he failed the test</u>.",
    underlinedPart: "because he failed the test",
    questionOptions: ["Why is he sad?", "Who is sad?", "What is he doing?", "When is he sad?"],
    correctAnswer: "Why is he sad?",
    translation: "他很伤心因为他考试不及格。→ 他为什么伤心？",
    explanation: "对原因提问用 Why。"
  },
  {
    statement: "She has <u>two cats</u>.",
    underlinedPart: "two cats",
    questionOptions: ["How many cats does she have?", "What does she have?", "Who has cats?", "Where are the cats?"],
    correctAnswer: "How many cats does she have?",
    translation: "她有两只猫。→ 她有多少只猫？",
    explanation: "对可数名词数量提问用 How many。"
  },
  {
    statement: "The book is <u>interesting</u>.",
    underlinedPart: "interesting",
    questionOptions: ["How is the book?", "What is the book?", "Who has the book?", "Where is the book?"],
    correctAnswer: "How is the book?",
    translation: "这本书很有趣。→ 这本书怎么样？",
    explanation: "对评价或状态提问用 How。"
  },
  {
    statement: "He walked <u>to school</u>.",
    underlinedPart: "to school",
    questionOptions: ["Where did he walk?", "How did he go to school?", "When did he walk?", "Who walked?"],
    correctAnswer: "Where did he walk?",
    translation: "他走路去学校。→ 他走到哪里？",
    explanation: "对目的地提问用 Where。"
  },
  {
    statement: "She will leave <u>tomorrow morning</u>.",
    underlinedPart: "tomorrow morning",
    questionOptions: ["When will she leave?", "Where will she leave?", "Why will she leave?", "Who will leave?"],
    correctAnswer: "When will she leave?",
    translation: "她明天早上离开。→ 她什么时候离开？",
    explanation: "对时间提问用 When。"
  },
  {
    statement: "They are playing <u>football</u>.",
    underlinedPart: "football",
    questionOptions: ["What are they playing?", "Who are playing?", "Where are they playing?", "When are they playing?"],
    correctAnswer: "What are they playing?",
    translation: "他们在踢足球。→ 他们在玩什么？",
    explanation: "对活动内容提问用 What。"
  },
  {
    statement: "The store is <u>on Main Street</u>.",
    underlinedPart: "on Main Street",
    questionOptions: ["Where is the store?", "What is on Main Street?", "Who owns the store?", "When is the store open?"],
    correctAnswer: "Where is the store?",
    translation: "商店在主街上。→ 商店在哪里？",
    explanation: "对地点提问用 Where。"
  },
  {
    statement: "He weighs <u>70 kilograms</u>.",
    underlinedPart: "70 kilograms",
    questionOptions: ["How much does he weigh?", "How many kilograms is he?", "Who weighs 70 kg?", "What weighs 70 kg?"],
    correctAnswer: "How much does he weigh?",
    translation: "他体重70公斤。→ 他体重多少？",
    explanation: "对体重提问用 How much。"
  },
  {
    statement: "She is wearing <u>a red dress</u>.",
    underlinedPart: "a red dress",
    questionOptions: ["What is she wearing?", "Who is wearing a dress?", "Where is she wearing?", "When is she wearing?"],
    correctAnswer: "What is she wearing?",
    translation: "她穿着红裙子。→ 她穿着什么？",
    explanation: "对穿着的衣物提问用 What。"
  },
  {
    statement: "He met her <u>at the station</u>.",
    underlinedPart: "at the station",
    questionOptions: ["Where did he meet her?", "When did he meet her?", "Who did he meet?", "What did he do?"],
    correctAnswer: "Where did he meet her?",
    translation: "他在车站遇见她。→ 他在哪里遇见她？",
    explanation: "对地点提问用 Where。"
  },
  {
    statement: "The concert starts <u>at 7:30</u>.",
    underlinedPart: "at 7:30",
    questionOptions: ["When does the concert start?", "Where does the concert start?", "What starts at 7:30?", "Who starts the concert?"],
    correctAnswer: "When does the concert start?",
    translation: "音乐会7:30开始。→ 音乐会什么时候开始？",
    explanation: "对开始时间提问用 When。"
  },
  {
    statement: "She speaks <u>loudly</u>.",
    underlinedPart: "loudly",
    questionOptions: ["How does she speak?", "What does she speak?", "Who speaks loudly?", "When does she speak?"],
    correctAnswer: "How does she speak?",
    translation: "她说话声音大。→ 她怎么说话？",
    explanation: "对说话方式提问用 How。"
  },
  {
    statement: "He is looking for <u>his keys</u>.",
    underlinedPart: "his keys",
    questionOptions: ["What is he looking for?", "Who is looking for keys?", "Where is he looking?", "When is he looking?"],
    correctAnswer: "What is he looking for?",
    translation: "他在找他的钥匙。→ 他在找什么？",
    explanation: "对寻找的物品提问用 What。"
  },
  {
    statement: "She drinks <u>milk</u> every day.",
    underlinedPart: "milk",
    questionOptions: ["What does she drink every day?", "When does she drink milk?", "Who drinks milk?", "How much does she drink?"],
    correctAnswer: "What does she drink every day?",
    translation: "她每天喝牛奶。→ 她每天喝什么？",
    explanation: "对喝的东西提问用 What。"
  },
  {
    statement: "They live in <u>a big house</u>.",
    underlinedPart: "a big house",
    questionOptions: ["What do they live in?", "Where do they live?", "Who lives in a big house?", "When do they live?"],
    correctAnswer: "What do they live in?",
    translation: "他们住在大房子里。→ 他们住在什么样的房子？",
    explanation: "对房子类型提问用 What。"
  },
  {
    statement: "He chose <u>the red shirt</u>.",
    underlinedPart: "the red shirt",
    questionOptions: ["Which shirt did he choose?", "What did he choose?", "Who chose the shirt?", "When did he choose?"],
    correctAnswer: "Which shirt did he choose?",
    translation: "他选了红衬衫。→ 他选了哪件衬衫？",
    explanation: "在特定范围内选择用 Which。"
  },
  {
    statement: "She exercises <u>every morning</u>.",
    underlinedPart: "every morning",
    questionOptions: ["When does she exercise?", "Where does she exercise?", "What does she do?", "Who exercises?"],
    correctAnswer: "When does she exercise?",
    translation: "她每天早上锻炼。→ 她什么时候锻炼？",
    explanation: "对锻炼时间提问用 When。"
  },
  {
    statement: "The trip costs <u>500 dollars</u>.",
    underlinedPart: "500 dollars",
    questionOptions: ["How much does the trip cost?", "How many does it cost?", "What costs 500 dollars?", "Who paid for the trip?"],
    correctAnswer: "How much does the trip cost?",
    translation: "旅行花费500美元。→ 旅行花费多少？",
    explanation: "对价格提问用 How much。"
  },
  {
    statement: "He is angry <u>because of the noise</u>.",
    underlinedPart: "because of the noise",
    questionOptions: ["Why is he angry?", "Who is angry?", "What is he doing?", "When is he angry?"],
    correctAnswer: "Why is he angry?",
    translation: "他因为噪音而生气。→ 他为什么生气？",
    explanation: "对原因提问用 Why。"
  },
  {
    statement: "She has been waiting <u>for 2 hours</u>.",
    underlinedPart: "for 2 hours",
    questionOptions: ["How long has she been waiting?", "When has she been waiting?", "Who has been waiting?", "What has she been doing?"],
    correctAnswer: "How long has she been waiting?",
    translation: "她已经等了2小时。→ 她等了多久？",
    explanation: "对等待时长提问用 How long。"
  },
  {
    statement: "They play tennis <u>twice a week</u>.",
    underlinedPart: "twice a week",
    questionOptions: ["How often do they play tennis?", "When do they play tennis?", "Where do they play?", "What do they play?"],
    correctAnswer: "How often do they play tennis?",
    translation: "他们一周打两次网球。→ 他们多久打一次网球？",
    explanation: "对频率提问用 How often。"
  },
  {
    statement: "The building is <u>100 meters tall</u>.",
    underlinedPart: "100 meters tall",
    questionOptions: ["How tall is the building?", "How old is the building?", "What is 100 meters?", "Where is the building?"],
    correctAnswer: "How tall is the building?",
    translation: "这栋楼100米高。→ 这栋楼有多高？",
    explanation: "对高度提问用 How tall。"
  },
  {
    statement: "He solved it <u>by using a calculator</u>.",
    underlinedPart: "by using a calculator",
    questionOptions: ["How did he solve it?", "What did he solve?", "When did he solve it?", "Who solved it?"],
    correctAnswer: "How did he solve it?",
    translation: "他用计算器解决了它。→ 他怎么解决的？",
    explanation: "对解决方法提问用 How。"
  }
]

// 生成带完整选项的题目
export const generateStatementToQuestionData = () => {
  return statementToQuestionData.map((q, index) => ({
    id: index + 1,
    statement: q.statement,
    underlinedPart: q.underlinedPart,
    questionOptions: q.questionOptions,
    correctAnswer: q.correctAnswer,
    translation: q.translation,
    explanation: q.explanation,
    selectedAnswer: null,
    showResult: false,
    isCorrect: false,
    status: 'unanswered'
  }))
}
