<template>
  <div class="gerund-infinitive-learning">
    <header class="header">
      <h1>Doing vs To Do 用法详解</h1>
      <p>掌握动名词(doing)和不定式(to do)的用法区别</p>
    </header>

    <div class="tab-navigation">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        class="tab-button"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <span class="tab-text">{{ tab.name }}</span>
      </button>
    </div>

    <main class="main-content">
      <!-- 用法解释部分 -->
      <section v-if="activeTab === 'explanation'" class="explanation-section">
        <h2>用法解释</h2>
        
        <!-- 核心概念说明 -->
        <div class="core-concept">
          <div class="concept-card todo-concept">
            <h3>💡 To Do (不定式)</h3>
            <p class="concept-text">
              <strong>To do 是不定式，表示不确定的事、未来还没有做的事情。</strong>
            </p>
            <ul class="concept-list">
              <li>强调<strong>目的</strong>：我来这里是为了学习 (I came here <strong>to learn</strong>)</li>
              <li>表示<strong>将来</strong>：我想要去旅行 (I want <strong>to travel</strong>)</li>
              <li>指向<strong>未完成</strong>的动作或计划</li>
            </ul>
          </div>
          
          <div class="concept-card doing-concept">
            <h3>💡 Doing (动名词)</h3>
            <p class="concept-text">
              <strong>Doing 是动名词，把一个动作变成一件事情，强调这件事情的过程。</strong>
            </p>
            <ul class="concept-list">
              <li>强调<strong>过程和体验</strong>：我享受游泳 (I enjoy <strong>swimming</strong>)</li>
              <li>表示<strong>已知的经历</strong>：我记得见过他 (I remember <strong>meeting</strong> him)</li>
              <li>关键理解：<strong>我不能享受没有做过的事情</strong> ✓</li>
            </ul>
          </div>
        </div>
        
        <div class="preposition-cards">
          <div class="preposition-card">
            <h3 class="doing-title">只接 Doing</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>特定动词</h4>
                <ul>
                  <li>enjoy, finish, avoid, keep, mind, suggest</li>
                  <li>practice, consider, admit, deny, imagine, miss</li>
                  <li>例: I enjoy <strong>reading</strong> books.</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>介词后</h4>
                <ul>
                  <li>所有介词后面必须接动名词</li>
                  <li>good at <strong>doing</strong>, interested in <strong>doing</strong></li>
                  <li>Thank you for <strong>helping</strong> me.</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>固定搭配</h4>
                <ul>
                  <li>look forward to <strong>doing</strong></li>
                  <li>be used to <strong>doing</strong> (习惯做某事)</li>
                  <li>can't help <strong>doing</strong> (忍不住)</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card">
            <h3 class="todo-title">只接 To Do</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>特定动词</h4>
                <ul>
                  <li>want, decide, hope, plan, need, agree</li>
                  <li>promise, refuse, choose, offer, expect, manage</li>
                  <li>例: I want <strong>to learn</strong> English.</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>表示目的</h4>
                <ul>
                  <li>I came here <strong>to help</strong> you.</li>
                  <li>She studies hard <strong>to pass</strong> the exam.</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>形容词后</h4>
                <ul>
                  <li>easy <strong>to do</strong>, happy <strong>to see</strong> you</li>
                  <li>疑问词后: how <strong>to do</strong>, what <strong>to do</strong></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card">
            <h3 class="both-title">两者都可以</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>意思相同</h4>
                <ul>
                  <li>like, love, hate, prefer, start, begin</li>
                  <li>I like <strong>swimming</strong> / <strong>to swim</strong></li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>意思不同</h4>
                <ul>
                  <li><strong>remember to do</strong>: 记得去做(未做)</li>
                  <li><strong>remember doing</strong>: 记得做过(已做)</li>
                  <li><strong>forget to do</strong>: 忘记去做(未做)</li>
                  <li><strong>forget doing</strong>: 忘记做过(已做)</li>
                  <li><strong>stop to do</strong>: 停下来去做另一件事</li>
                  <li><strong>stop doing</strong>: 停止正在做的事</li>
                  <li><strong>try to do</strong>: 努力做某事</li>
                  <li><strong>try doing</strong>: 尝试用某种方法</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 图表部分 -->
      <section v-if="activeTab === 'chart'" class="chart-section">
        <h2>用法对比图</h2>
        <div class="chart-container">
          <div class="chart">
            <h3>动词分类对比</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell label-cell">类型</div>
                <div class="chart-cell">只用Doing</div>
                <div class="chart-cell">只用To Do</div>
                <div class="chart-cell">都可以(意思相同)</div>
                <div class="chart-cell">都可以(意思不同)</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">动词举例</div>
                <div class="chart-cell">enjoy, finish, avoid, keep, mind, suggest, practice</div>
                <div class="chart-cell">want, decide, hope, plan, need, agree, promise</div>
                <div class="chart-cell">like, love, hate, prefer, start, begin</div>
                <div class="chart-cell">remember, forget, stop, try, regret</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">例句</div>
                <div class="chart-cell">I enjoy <strong>reading</strong></div>
                <div class="chart-cell">I want <strong>to learn</strong></div>
                <div class="chart-cell">I like <strong>swimming</strong> / <strong>to swim</strong></div>
                <div class="chart-cell">remember <strong>doing</strong>(已做) / <strong>to do</strong>(未做)</div>
              </div>
            </div>
          </div>

          <div class="chart">
            <h3>使用场景对比</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell">场景</div>
                <div class="chart-cell">使用形式</div>
                <div class="chart-cell">示例</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">介词后</div>
                <div class="chart-cell highlight-doing">只用 Doing</div>
                <div class="chart-cell">good at <strong>doing</strong>, interested in <strong>doing</strong></div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">表示目的</div>
                <div class="chart-cell highlight-todo">只用 To Do</div>
                <div class="chart-cell">I came here <strong>to learn</strong></div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">作主语</div>
                <div class="chart-cell highlight-doing">常用 Doing</div>
                <div class="chart-cell"><strong>Swimming</strong> is healthy</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">形容词后</div>
                <div class="chart-cell highlight-todo">只用 To Do</div>
                <div class="chart-cell">easy <strong>to do</strong>, happy <strong>to see</strong></div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">固定搭配</div>
                <div class="chart-cell highlight-doing">只用 Doing</div>
                <div class="chart-cell">look forward to <strong>doing</strong>, can't help <strong>doing</strong></div>
              </div>
              <div class="chart-row">
                <div class="chart-cell preposition">Go活动</div>
                <div class="chart-cell highlight-doing">只用 Doing</div>
                <div class="chart-cell">go <strong>shopping</strong>, go <strong>swimming</strong></div>
              </div>
            </div>
          </div>

          <div class="chart">
            <h3>意思不同的重要动词</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell label-cell">动词</div>
                <div class="chart-cell">Doing 含义</div>
                <div class="chart-cell">To Do 含义</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">remember</div>
                <div class="chart-cell">记得做过(已做)<br/>remember <strong>meeting</strong> him</div>
                <div class="chart-cell">记得要做(未做)<br/>remember <strong>to lock</strong> the door</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">forget</div>
                <div class="chart-cell">忘记做过(已做)<br/>forget <strong>seeing</strong> him</div>
                <div class="chart-cell">忘记要做(未做)<br/>forget <strong>to call</strong> you</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">stop</div>
                <div class="chart-cell">停止正在做的事<br/>stop <strong>talking</strong></div>
                <div class="chart-cell">停下来去做另一件事<br/>stop <strong>to rest</strong></div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">try</div>
                <div class="chart-cell">尝试某种方法<br/>try <strong>pushing</strong> the door</div>
                <div class="chart-cell">努力做某事<br/>try <strong>to open</strong> it</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">regret</div>
                <div class="chart-cell">后悔做过(已做)<br/>regret <strong>telling</strong> him</div>
                <div class="chart-cell">遗憾要做(正式)<br/>regret <strong>to inform</strong> you</div>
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
          <button @click="submitAnswers" class="btn-success" :disabled="!allQuestionsAnswered">提交答案</button>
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
                <p><strong>解析：</strong>{{ question.explanation }}</p>
                <p v-if="!question.isCorrect"><strong>错误原因：</strong>你选择了 "{{ question.selectedAnswer }}"，但正确答案是 "{{ question.correctAnswer }}"</p>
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
import { generateGerundInfinitiveQuestions } from '../data/gerundInfinitiveQuestions'

export default {
  name: 'GerundInfinitiveLearning',
  setup() {
    const currentQuestions = ref([])
    const questionBank = ref([])
    const activeTab = ref('explanation')
    
    const tabs = [
      { id: 'explanation', name: '用法解释' },
      { id: 'chart', name: '图例' },
      { id: 'practice', name: '练习' }
    ]
    
    const generateQuestionBank = () => {
      return generateGerundInfinitiveQuestions()
    }
    
    const generateNewQuestions = () => {
      const shuffled = [...questionBank.value].sort(() => 0.5 - Math.random())
      currentQuestions.value = shuffled.slice(0, 6).map(q => ({
        ...q,
        selectedAnswer: null,
        showResult: false,
        isCorrect: false,
        status: 'unanswered'
      }))
    }
    
    const submitAnswers = () => {
      currentQuestions.value.forEach(question => {
        if (question.selectedAnswer) {
          question.showResult = true
          question.isCorrect = question.selectedAnswer === question.correctAnswer
          question.status = question.isCorrect ? 'correct' : 'incorrect'
        } else {
          question.showResult = true
          question.isCorrect = false
          question.status = 'unanswered'
        }
      })
    }
    
    const resetQuiz = () => {
      currentQuestions.value.forEach(question => {
        question.selectedAnswer = null
        question.showResult = false
        question.isCorrect = false
        question.status = 'unanswered'
      })
    }
    
    const resetAndGenerateNew = () => {
      resetQuiz()
      generateNewQuestions()
    }
    
    const allQuestionsAnswered = computed(() => {
      return currentQuestions.value.every(q => q.selectedAnswer !== null)
    })
    
    const hasAnswered = computed(() => {
      return currentQuestions.value.some(q => q.selectedAnswer !== null)
    })
    
    const getQuestionStatusText = (status) => {
      switch (status) {
        case 'unanswered': return '未回答'
        case 'answered': return '已回答'
        case 'correct': return '正确'
        case 'incorrect': return '错误'
        default: return '未回答'
      }
    }
    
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
      tabs
    }
  }
}
</script>

<style scoped>
.gerund-infinitive-learning {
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

.main-content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.explanation-section {
  background-color: #f8f9fa;
  padding: 2rem;
  margin: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.explanation-section h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

/* 核心概念说明样式 */
.core-concept {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.concept-card {
  flex: 1;
  min-width: 300px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.concept-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(102, 126, 234, 0.4);
}

.todo-concept {
  background: linear-gradient(135deg, #e28eb4 0%, #d9597a 100%);
}

.doing-concept {
  background: linear-gradient(135deg, #6ba3e8 0%, #3ec7d8 100%);
}

.concept-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: white;
  text-align: left;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 0.5rem;
}

.concept-text {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  padding: 1rem;
  border-radius: 8px;
  text-align: left;
}

.concept-text strong {
  color: #fff;
  font-size: 1.05rem;
}

.concept-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.concept-list li {
  padding: 0.6rem 0;
  padding-left: 1.5rem;
  position: relative;
  font-size: 1rem;
  line-height: 1.6;
  text-align: left;
}

.concept-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.5rem;
  line-height: 1;
}

.concept-list li strong {
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.5);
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

.doing-title {
  color: #3498db;
  background-color: #e8f4fc;
}

.todo-title {
  color: #e74c3c;
  background-color: #fdeaea;
}

.both-title {
  color: #2ecc71;
  background-color: #e8f8f0;
}

.usage-item {
  margin-bottom: 1.5rem;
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

.usage-item strong {
  color: #3498db;
}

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
  justify-content: center;
  flex-wrap: wrap;
  flex-direction: column;
}

.chart {
  flex: 1;
  width: 100%;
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
  min-height: 50px;
  align-items: center;
}

.chart-row:last-child {
  border-bottom: none;
}

.chart-row.header {
  background-color: #f2f2f2;
  font-weight: bold;
  margin-bottom: 0;
  min-height: 45px;
}

.chart-cell {
  flex: 1;
  padding: 0.8rem;
  text-align: center;
  border-right: 1px solid #eee;
  line-height: 1.6;
}

.chart-cell:last-child {
  border-right: none;
}

.chart-cell.preposition {
  font-weight: bold;
  background-color: #f8f9fa;
  flex: 0 0 120px;
}

.chart-cell.label-cell {
  font-weight: bold;
  background-color: #f8f9fa;
  flex: 0 0 100px;
  min-width: 100px;
}

.chart-cell strong {
  color: #3498db;
  font-weight: 600;
}

.highlight-doing {
  background-color: #e3f2fd;
  color: #1976d2;
  font-weight: 600;
}

.highlight-todo {
  background-color: #fce4ec;
  color: #c2185b;
  font-weight: 600;
}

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
  
  .main-content {
    padding: 1rem;
  }
  
  .explanation-section, .chart-section, .quiz-section {
    padding: 1rem;
  }
  
  .core-concept {
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .concept-card {
    min-width: auto;
    padding: 1.5rem;
  }
  
  .concept-card h3 {
    font-size: 1.3rem;
  }
  
  .concept-text {
    font-size: 1rem;
  }
  
  .concept-list li {
    font-size: 0.95rem;
  }
  
  .preposition-cards, .chart-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .preposition-card, .chart {
    min-width: auto;
    padding: 1rem;
  }
  
  .chart h3 {
    font-size: 1.2rem;
  }
  
  .chart-row {
    flex-direction: column;
    min-height: auto;
  }
  
  .chart-cell {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #eee;
    padding: 0.6rem;
    text-align: left;
  }
  
  .chart-cell:last-child {
    border-bottom: none;
  }
  
  .chart-cell.preposition {
    flex: none;
    font-size: 1rem;
    background-color: #e3f2fd;
    color: #1976d2;
  }
  
  .chart-cell.label-cell {
    flex: none;
    min-width: auto;
    font-size: 1rem;
    background-color: #e3f2fd;
    color: #1976d2;
  }
  
  .chart-row.header .chart-cell {
    display: none;
  }
  
  .chart-row.header .chart-cell:first-child {
    display: block;
    text-align: center;
  }
}

/* 响应式设计 - 侧边栏收起时优化 */
@media (min-width: 769px) {
  .gerund-infinitive-learning {
    transition: all 0.3s ease;
  }
  
  /* 当侧边栏收起时，主内容区域扩大 */
  .app-container:has(.sidebar.collapsed) .gerund-infinitive-learning {
    max-width: 100%;
    padding: 0 2rem;
  }
  
  /* 用法解释部分优化 */
  .app-container:has(.sidebar.collapsed) .explanation-section {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  /* 核心概念卡片布局优化 */
  .app-container:has(.sidebar.collapsed) .core-concept {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 2rem;
  }
  
  /* 概念卡片优化 */
  .app-container:has(.sidebar.collapsed) .concept-card {
    min-width: 350px;
    padding: 2.5rem;
  }
  
  /* 图表部分优化 */
  .app-container:has(.sidebar.collapsed) .chart-container {
    grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
    gap: 2rem;
  }
  
  /* 练习部分优化 */
  .app-container:has(.sidebar.collapsed) .quiz-section {
    max-width: 1200px;
    margin: 2rem auto;
  }
  
  .app-container:has(.sidebar.collapsed) .questions-container {
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 2rem;
  }
  
  /* 图表表格优化 */
  .app-container:has(.sidebar.collapsed) .chart-table {
    font-size: 1.1rem;
  }
  
  .app-container:has(.sidebar.collapsed) .chart-cell {
    padding: 1.2rem;
  }
}
</style>
