// 知识点数据
export const knowledgeItems = [
  {
    id: 'prepositions',
    title: 'in, at, on 区别',
    description: '学习英语中In, At, On三个常用介词的用法区别',
    icon: 'BookIcon',
    path: '/prepositions'
  },
  {
    id: 'gerund-infinitive',
    title: 'doing 和 to do 区别',
    description: '学习动名词(doing)和不定式(to do)的用法区别',
    icon: 'BookIcon',
    path: '/gerund-infinitive'
  },
  {
    id: 'question-conversion',
    title: '一般变特殊',
    description: '掌握一般疑问句和特殊疑问句的转换方法',
    icon: 'GrammarIcon',
    path: '/question-conversion'
  },
  {
    id: 'statement-to-question',
    title: '肯定句变特殊疑问句',
    description: '学习如何将肯定句转换为特殊疑问句，掌握疑问词的使用',
    icon: 'GrammarIcon',
    path: '/statement-to-question'
  },
  {
    id: 'pronoun-learning',
    title: '人称/物主/反身代词',
    description: '学习英文中人称代词、物主代词、反身代词的用法和区别',
    icon: 'BookIcon',
    path: '/pronoun-learning'
  }
]

// 根据ID获取知识点
export const getKnowledgeItemById = (id) => {
  return knowledgeItems.find(item => item.id === id)
}

// 根据路径获取知识点
export const getKnowledgeItemByPath = (path) => {
  return knowledgeItems.find(item => item.path === path)
}

// 获取所有知识点路径
export const getAllPaths = () => {
  return knowledgeItems.map(item => item.path)
}