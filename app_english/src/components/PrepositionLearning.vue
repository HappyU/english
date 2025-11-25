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

<style scoped>
.preposition-learning {
  width: 100%;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
}

.header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
}

.header p {
  color: #7f8c8d;
  font-size: 1.2rem;
}

/* 标签导航样式 */
.tab-navigation {
  display: flex;
  border-bottom: 2px solid #e9ecef;
  margin-bottom: 24px;
}

.tab-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-size: 16px;
  color: #6c757d;
  transition: all 0.2s ease;
  margin-right: 8px;
}

.tab-button:hover {
  color: #3498db;
  background-color: rgba(52, 152, 219, 0.05);
}

.tab-button.active {
  color: #3498db;
  border-bottom-color: #3498db;
  font-weight: 600;
}

.tab-button svg {
  width: 18px;
  height: 18px;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* 用法解释部分 */
.explanation-section {
  background-color: #f8f9fa;
  padding: 2rem;
  margin: 1rem;
  /* padding-right: 1rem; */
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  overflow-x: hidden;
}

.explanation-section h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.preposition-cards {
  display: flex;
  gap: 1.5rem;
  justify-content: space-between;
  flex-wrap: wrap;
}

.preposition-card {
  flex: 1;
  min-width: 300px;
  background-color: white;
  border-radius: 10px;
  padding: 1.5rem;
  padding-right: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow-x: hidden;
}

.preposition-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.preposition-card h3 {
  text-align: left;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  padding: 0.5rem;
  border-radius: 8px;
}

.in-card h3 {
  color: #3498db;
  background-color: #e8f4fc;
}

.at-card h3 {
  color: #e74c3c;
  background-color: #fdeaea;
}

.on-card h3 {
  color: #2ecc71;
  background-color: #e8f8f0;
}

.usage-item {
  margin-bottom: 1.5rem;
  overflow-x: hidden;
}

.usage-item h4 {
  text-align: left;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.3rem;
}

.usage-item ul {
  padding-left: 1.2rem;
  margin: 0;
  text-align: left;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.usage-item li {
  margin-bottom: 0.4rem;
  color: #555;
  line-height: 1.5;
  text-align: left;
}

/* 图表部分 */
.chart-section {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin: 1rem;
}

.chart-section h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.chart-container {
  display: flex;
  gap: 2rem;
  justify-content: space-between;
  flex-wrap: wrap;
}

.chart {
  flex: 1;
  min-width: 300px;
  background-color: white;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.chart h3 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.chart-table {
  width: 100%;
  border-collapse: collapse;
}

.chart-row {
  display: flex;
  border-bottom: 1px solid #eee;
}

.chart-row:last-child {
  border-bottom: none;
}

.chart-row.header {
  background-color: #f2f2f2;
  font-weight: bold;
  margin-bottom: 0;
}

.chart-cell {
  flex: 1;
  padding: 0.8rem;
  text-align: center;
  border-right: 1px solid #eee;
}

.chart-cell:last-child {
  border-right: none;
}

.chart-cell.preposition {
  font-weight: bold;
  background-color: #f2f2f2;
}

.chart-cell.correct {
  color: #2ecc71;
  font-weight: bold;
}

/* 练习题部分 */
.quiz-section {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin: 1rem;
}

.quiz-section h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.quiz-controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.btn-primary, .btn-success, .btn-secondary {
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
}

.btn-success {
  background-color: #2ecc71;
  color: white;
}

.btn-success:hover {
  background-color: #27ae60;
}

.btn-success:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
}

.btn-secondary:hover {
  background-color: #7f8c8d;
}

.questions-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.question-card {
  background-color: white;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.question-card:hover {
  transform: translateY(-3px);
}

.question-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.question-number {
  font-weight: bold;
  color: #2c3e50;
}

.question-status {
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
}

.question-status.unanswered {
  background-color: #f8f9fa;
  color: #6c757d;
}

.question-status.answered {
  background-color: #d1ecf1;
  color: #0c5460;
}

.question-status.correct {
  background-color: #d4edda;
  color: #155724;
}

.question-status.incorrect {
  background-color: #f8d7da;
  color: #721c24;
}

.question-text {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #2c3e50;
  text-align: left;
}

.options {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.option-label {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.option-label:hover {
  background-color: #f8f9fa;
}

.option-label.selected {
  background-color: #e3f2fd;
  border-color: #3498db;
}

.option-label.correct {
  background-color: #d4edda;
  border-color: #2ecc71;
}

.option-label.incorrect {
  background-color: #f8d7da;
  border-color: #e74c3c;
}

.option-label input {
  margin-right: 0.5rem;
}

.result-section {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  text-align: left;
}

.answer-status {
  font-weight: bold;
  margin-bottom: 0.5rem;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  display: inline-block;
}

.answer-status.correct {
  background-color: #d4edda;
  color: #155724;
}

.answer-status.incorrect {
  background-color: #f8d7da;
  color: #721c24;
}

.answer-explanation p {
  margin: 0.3rem 0;
  line-height: 1.5;
  text-align: left;
}

.answer-explanation strong {
  color: #2c3e50;
}

@media (max-width: 768px) {
  .header {
    padding: 1rem;
  }
  
  .header h1 {
    font-size: 1.5rem;
  }
  
  .header p {
    font-size: 0.9rem;
  }
  
  .tab-navigation {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .tab-button {
    flex: 1;
    min-width: 100px;
    padding: 0.5rem 0.75rem;
  }
  
  .tab-text {
    font-size: 0.9rem;
  }
  
  .main-content {
    padding: 1rem;
  }
  
  .explanation-section, .chart-section, .quiz-section {
    padding: 1rem;
  }
  
  .explanation-section h2, .chart-section h2, .quiz-section h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }
  
  .preposition-cards, .chart-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .preposition-card, .chart {
    min-width: auto;
    padding: 1rem;
  }
  
  .preposition-card h3, .chart h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }
  
  .usage-item h4 {
    font-size: 1rem;
  }
  
  .usage-item li {
    font-size: 0.9rem;
  }
  
  .quiz-controls {
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  
  .btn-primary, .btn-success, .btn-secondary {
    width: 100%;
    padding: 0.75rem;
  }
  
  .question-card {
    padding: 1rem;
  }
  
  .question-text {
    font-size: 1rem;
  }
  
  .options {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .option-label {
    padding: 0.75rem;
  }
  
  .chart-cell {
    padding: 0.5rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .header {
    padding: 0.75rem;
  }
  
  .header h1 {
    font-size: 1.25rem;
  }
  
  .header p {
    font-size: 0.85rem;
  }
  
  .tab-button {
    padding: 0.5rem;
    min-width: 80px;
  }
  
  .tab-text {
    font-size: 0.85rem;
  }
  
  .tab-icon {
    display: none;
  }
  
  .main-content {
    padding: 0.75rem;
  }
  
  .explanation-section, .chart-section, .quiz-section {
    padding: 0.75rem;
  }
  
  .explanation-section h2, .chart-section h2, .quiz-section h2 {
    font-size: 1.3rem;
  }
  
  .preposition-card, .chart {
    padding: 0.75rem;
  }
  
  .preposition-card h3, .chart h3 {
    font-size: 1.1rem;
  }
  
  .usage-item h4 {
    font-size: 0.95rem;
  }
  
  .usage-item li {
    font-size: 0.85rem;
  }
  
  .question-text {
    font-size: 0.95rem;
  }
  
  .option-label {
    padding: 0.5rem;
    font-size: 0.9rem;
  }
  
  .chart-cell {
    padding: 0.4rem;
    font-size: 0.8rem;
  }
  
  .question-status {
    font-size: 0.75rem;
    padding: 0.15rem 0.5rem;
  }
}
/* 响应式设计 - 侧边栏收起时优化 */
@media (min-width: 769px) {
  .preposition-learning {
    transition: all 0.3s ease;
  }
  
  /* 当侧边栏收起时，主内容区域扩大 */
  .app-container:has(.sidebar.collapsed) .preposition-learning {
    max-width: 100%;
    padding: 0 2rem;
  }
  
  /* 用法解释部分优化 */
  .app-container:has(.sidebar.collapsed) .explanation-section {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  /* 介词卡片布局优化 */
  .app-container:has(.sidebar.collapsed) .preposition-cards {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
  }
  
  /* 图表部分优化 */
  .app-container:has(.sidebar.collapsed) .chart-container {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 2rem;
  }
  
  /* 练习部分优化 */
  .app-container:has(.sidebar.collapsed) .quiz-section {
    max-width: 1200px;
    margin: 2rem auto;
  }
  
  .app-container:has(.sidebar.collapsed) .questions-container {
    grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
    gap: 2rem;
  }
  
  /* 图表表格优化 */
  .app-container:has(.sidebar.collapsed) .chart-table {
    font-size: 1rem;
  }
  
  .app-container:has(.sidebar.collapsed) .chart-cell {
    padding: 1rem;
  }
}
</style>