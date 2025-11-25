<template>
  <div class="preposition-learning">
    <header class="header">
      <h1>英语介词：In, At, On</h1>
      <p>掌握英语中最常用的三个介词的用法</p>
    </header>

    <div class="tab-navigation">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        class="tab-button"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <span class="tab-icon">
          <component :is="tab.icon" />
        </span>
        <span class="tab-text">{{ tab.name }}</span>
      </button>
    </div>

    <main class="main-content">
      <!-- 用法解释部分 -->
      <section v-if="activeTab === 'explanation'" class="explanation-section">
        <h2>介词用法解释</h2>
        <div class="preposition-cards">
          <div class="preposition-card in-card">
            <h3>IN</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>时间用法</h4>
                <ul>
                  <li>用于年、月、季节：in 2023, in May, in summer</li>
                  <li>用于上午、下午、晚上：in the morning, in the afternoon</li>
                  <li>用于一段时间：in two weeks, in a moment</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>地点用法</h4>
                <ul>
                  <li>用于大地方：in China, in London</li>
                  <li>用于封闭空间：in a room, in a box</li>
                  <li>用于液体或物质中：in the water, in the sky</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card at-card">
            <h3>AT</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>时间用法</h4>
                <ul>
                  <li>用于具体时刻：at 5 o'clock, at noon</li>
                  <li>用于特定时间点：at night, at the moment</li>
                  <li>用于节日：at Christmas, at Easter</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>地点用法</h4>
                <ul>
                  <li>用于具体位置：at the bus stop, at the door</li>
                  <li>用于特定地点：at school, at work</li>
                  <li>用于地址：at 25 Main Street</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card on-card">
            <h3>ON</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>时间用法</h4>
                <ul>
                  <li>用于星期几：on Monday, on Sunday</li>
                  <li>用于具体日期：on May 5th, on Christmas Day</li>
                  <li>用于特定日子：on my birthday, on New Year's Eve</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>地点用法</h4>
                <ul>
                  <li>用于表面上：on the table, on the wall</li>
                  <li>用于街道：on Oxford Street</li>
                  <li>用于交通工具：on a bus, on a train</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 图表部分 -->
      <section v-if="activeTab === 'chart'" class="chart-section">
        <h2>介词用法对比图</h2>
        <div class="chart-container">
          <div class="chart">
            <h3>时间用法对比</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell">介词</div>
                <div class="chart-cell">年/月/季节</div>
                <div class="chart-cell">星期/日期</div>
                <div class="chart-cell">具体时刻</div>
                <div class="chart-cell">时间段</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">IN</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell correct">✓</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">AT</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell">✗</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">ON</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
              </div>
            </div>
          </div>
          
          <div class="chart">
            <h3>地点用法对比</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell">介词</div>
                <div class="chart-cell">大地方/封闭空间</div>
                <div class="chart-cell">具体位置</div>
                <div class="chart-cell">表面上</div>
                <div class="chart-cell">街道</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">IN</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">AT</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">ON</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell">✗</div>
                <div class="chart-cell correct">✓</div>
                <div class="chart-cell correct">✓</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 练习题部分 -->
      <section v-if="activeTab === 'practice'" class="quiz-section">
        <h2>练习题</h2>
        <div class="quiz-controls">
          <button @click="generateNewQuestions" class="btn-primary">生成新题目</button>
          <button @click="submitAnswers" class="btn-success">提交答案</button>
          <button @click="resetAndGenerateNew" class="btn-secondary">重置</button>
        </div>
        
        <div class="questions-container">
          <div v-for="(question, index) in currentQuestions" :key="question.id" class="question-card">
            <div class="question-header">
              <span class="question-number">题目 {{ index + 1 }}</span>
              <span class="question-status" :class="question.status">{{ getQuestionStatusText(question.status) }}</span>
            </div>
            <div class="question-text">
              {{ question.sentence }}
            </div>
            <div class="options">
              <label 
                v-for="option in question.options" 
                :key="option"
                class="option-label"
                :class="{ 
                  'selected': question.selectedAnswer === option,
                  'correct': question.showResult && option === question.correctAnswer,
                  'incorrect': question.showResult && question.selectedAnswer === option && option !== question.correctAnswer
                }"
              >
                <input 
                  type="radio" 
                  :name="`question-${question.id}`" 
                  :value="option" 
                  v-model="question.selectedAnswer"
                  :disabled="question.showResult"
                >
                {{ option }}
              </label>
            </div>
            
            <div v-if="question.showResult" class="result-section">
              <div class="answer-status" :class="{ 'correct': question.isCorrect, 'incorrect': !question.isCorrect }">
                {{ question.isCorrect ? '✓ 正确' : '✗ 错误' }}
              </div>
              <div class="answer-explanation">
                <p><strong>正确答案：</strong>{{ question.correctAnswer }}</p>
                <p><strong>翻译：</strong>{{ question.translation }}</p>
                <p v-if="!question.isCorrect"><strong>错误原因：</strong>{{ question.explanation }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { prepositionQuestions, generateQuestions } from '../data'

export default {
  name: 'PrepositionLearning',
  setup() {
    const currentQuestions = ref([])
    const questionBank = ref([])
    const activeTab = ref('explanation') // 添加activeTab状态，默认显示解释部分
    
    // 定义标签页
    const tabs = [
      { id: 'explanation', name: '用法解释', icon: 'BookOpenIcon' },
      { id: 'chart', name: '图例', icon: 'ChartBarIcon' },
      { id: 'practice', name: '练习', icon: 'PencilIcon' }
    ]

    // 切换标签
    const setActiveTab = (tab) => {
      activeTab.value = tab
    }
    
    // 生成题库
    const generateQuestionBank = () => {
      return generateQuestions()
    }
    
    // 生成新的题目
    const generateNewQuestions = () => {
      // 随机选择6道题
      const shuffled = [...questionBank.value].sort(() => 0.5 - Math.random())
      currentQuestions.value = shuffled.slice(0, 6).map(q => ({
        ...q,
        selectedAnswer: null,
        showResult: false,
        isCorrect: false,
        status: 'unanswered'
      }))
    }
    
    // 提交答案
    const submitAnswers = () => {
      currentQuestions.value.forEach(question => {
        if (question.selectedAnswer) {
          question.showResult = true
          question.isCorrect = question.selectedAnswer === question.correctAnswer
          question.status = question.isCorrect ? 'correct' : 'incorrect'
        } else {
          // 对于未回答的题目，标记为未回答状态
          question.showResult = true
          question.isCorrect = false
          question.status = 'unanswered'
        }
      })
    }
    
    // 重置测验
    const resetQuiz = () => {
      currentQuestions.value.forEach(question => {
        question.selectedAnswer = null
        question.showResult = false
        question.isCorrect = false
        question.status = 'unanswered'
      })
    }
    
    // 重置并生成新题目
    const resetAndGenerateNew = () => {
      resetQuiz()
      generateNewQuestions()
    }
    
    // 检查是否所有题目都已回答
    const allQuestionsAnswered = computed(() => {
      return currentQuestions.value.every(q => q.selectedAnswer !== null)
    })
    
    // 检查是否有题目已回答
    const hasAnswered = computed(() => {
      return currentQuestions.value.some(q => q.selectedAnswer !== null)
    })
    
    // 获取题目状态文本
    const getQuestionStatusText = (status) => {
      switch (status) {
        case 'unanswered': return '未回答'
        case 'answered': return '已回答'
        case 'correct': return '正确'
        case 'incorrect': return '错误'
        default: return '未回答'
      }
    }
    
    // 初始化
    onMounted(() => {
      questionBank.value = generateQuestionBank()
      generateNewQuestions()
    })
    
    return {
      currentQuestions,
      generateNewQuestions,
      submitAnswers,
      resetQuiz,
      resetAndGenerateNew,
      allQuestionsAnswered,
      hasAnswered,
      getQuestionStatusText,
      activeTab,
      setActiveTab,
      tabs
    }
  }
}
</script>

<style src="@/assets/css/common.css"></style>
<style src="@/assets/css/pages/PrepositionLearning.css"></style>