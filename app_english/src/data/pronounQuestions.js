// 代词学习题目数据
export const pronounQuestions = [
  // 人称代词题目
  {
    id: 1,
    sentence: '___ am a student.',
    options: ['I', 'me', 'my', 'mine'],
    correctAnswer: 'I',
    translation: '我是一个学生。',
    explanation: '在句首作主语，应该用人称代词主格 "I"',
    type: 'personal'
  },
  {
    id: 2,
    sentence: 'She gave ___ a book.',
    options: ['I', 'me', 'my', 'mine'],
    correctAnswer: 'me',
    translation: '她给了我一本书。',
    explanation: '作动词宾语，应该用人称代词宾格 "me"',
    type: 'personal'
  },
  {
    id: 3,
    sentence: '___ is my brother.',
    options: ['He', 'Him', 'His', 'Himself'],
    correctAnswer: 'He',
    translation: '他是我哥哥。',
    explanation: '在句首作主语，应该用主格 "He"',
    type: 'personal'
  },
  {
    id: 4,
    sentence: 'I love ___.',
    options: ['she', 'her', 'hers', 'herself'],
    correctAnswer: 'her',
    translation: '我爱她。',
    explanation: '作动词宾语，应该用宾格 "her"',
    type: 'personal'
  },
  // 物主代词题目
  {
    id: 5,
    sentence: 'This is ___ book.',
    options: ['my', 'mine', 'me', 'I'],
    correctAnswer: 'my',
    translation: '这是我的书。',
    explanation: '后面接名词book，应该用形容词性物主代词 "my"',
    type: 'possessive'
  },
  {
    id: 6,
    sentence: 'The book is ___.',
    options: ['my', 'mine', 'me', 'I'],
    correctAnswer: 'mine',
    translation: '这本书是我的。',
    explanation: '后面没有名词，单独使用，应该用名词性物主代词 "mine"',
    type: 'possessive'
  },
  {
    id: 7,
    sentence: 'That car is ___.',
    options: ['your', 'yours', 'you', 'yourself'],
    correctAnswer: 'yours',
    translation: '那辆车是你的。',
    explanation: '单独使用，作表语，应该用名词性物主代词 "yours"',
    type: 'possessive'
  },
  {
    id: 8,
    sentence: 'Is this ___ pen?',
    options: ['your', 'yours', 'you', 'yourself'],
    correctAnswer: 'your',
    translation: '这是你的钢笔吗？',
    explanation: '后面接名词pen，应该用形容词性物主代词 "your"',
    type: 'possessive'
  },
  // 反身代词题目
  {
    id: 9,
    sentence: 'I hurt ___ yesterday.',
    options: ['me', 'myself', 'I', 'mine'],
    correctAnswer: 'myself',
    translation: '我昨天伤到了自己。',
    explanation: '主语和宾语是同一人，应该用反身代词 "myself"',
    type: 'reflexive'
  },
  {
    id: 10,
    sentence: 'He taught ___ English.',
    options: ['him', 'himself', 'he', 'his'],
    correctAnswer: 'himself',
    translation: '他自学英语。',
    explanation: '主语和宾语是同一人，应该用反身代词 "himself"',
    type: 'reflexive'
  },
  {
    id: 11,
    sentence: 'We enjoyed ___ at the party.',
    options: ['us', 'ourselves', 'our', 'ours'],
    correctAnswer: 'ourselves',
    translation: '我们在聚会上玩得很开心。',
    explanation: '主语和宾语是同一组人，应该用反身代词 "ourselves"',
    type: 'reflexive'
  },
  {
    id: 12,
    sentence: 'This house is ___.',
    options: ['their', 'theirs', 'them', 'they'],
    correctAnswer: 'theirs',
    translation: '这房子是他们的。',
    explanation: '单独使用，作表语，应该用名词性物主代词 "theirs"',
    type: 'possessive'
  },
  {
    id: 13,
    sentence: '___ are going to school.',
    options: ['We', 'Us', 'Our', 'Ours'],
    correctAnswer: 'We',
    translation: '我们要去上学。',
    explanation: '在句首作主语，应该用主格 "We"',
    type: 'personal'
  },
  {
    id: 14,
    sentence: 'The dog wagged ___ tail.',
    options: ['it', 'its', 'itself', 'it\'s'],
    correctAnswer: 'its',
    translation: '狗摇着它的尾巴。',
    explanation: '表示所属关系，后面接名词tail，应该用形容词性物主代词 "its"',
    type: 'possessive'
  },
  {
    id: 15,
    sentence: 'Be careful with ___.',
    options: ['you', 'yourself', 'your', 'yours'],
    correctAnswer: 'yourself',
    translation: '照顾好你自己。',
    explanation: '祈使句中，隐含主语是you，宾语指同一人，应该用反身代词 "yourself"',
    type: 'reflexive'
  }
]

// 生成题目函数
export const generateQuestions = () => {
  return [...pronounQuestions]
}