import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import PrepositionLearning from '../components/PrepositionLearning.vue'
import GerundInfinitiveLearning from '../components/GerundInfinitiveLearning.vue'
import QuestionConversionLearning from '../components/QuestionConversionLearning.vue'
import StatementToQuestionLearning from '../components/StatementToQuestionLearning.vue'
import PronounLearning from '../components/PronounLearning.vue'
import { knowledgeItems } from '../data'

// 动态生成路由
const generateRoutes = () => {
  const routes = [
    {
      path: '/',
      name: 'Home',
      component: HomePage
    }
  ]
  
  // 为每个知识点添加路由
  knowledgeItems.forEach(item => {
    // 为不同知识点使用特定组件
    let component = PrepositionLearning
    if (item.id === 'gerund-infinitive') {
      component = GerundInfinitiveLearning
    } else if (item.id === 'question-conversion') {
      component = QuestionConversionLearning
    } else if (item.id === 'statement-to-question') {
      component = StatementToQuestionLearning
    } else if (item.id === 'pronoun-learning') {
      component = PronounLearning
    }
    
    routes.push({
      path: item.path,
      name: item.id,
      component: component,
      props: { itemId: item.id }
    })
  })
  
  // 添加旧路由的重定向
  routes.push({
    path: '/knowledge/:id',
    redirect: to => {
      const item = knowledgeItems.find(k => k.id === to.params.id)
      return item ? item.path : '/'
    }
  })
  
  return routes
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: generateRoutes()
})

export default router