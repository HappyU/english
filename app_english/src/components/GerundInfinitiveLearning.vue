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

<style src="@/assets/css/common.css"></style>
<style src="@/assets/css/pages/GerundInfinitiveLearning.css"></style>
