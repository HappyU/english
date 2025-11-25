<template>
  <div class="pronoun-learning">
    <header class="header">
      <div class="back-button" @click="goBack">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
      </div>
      <h1>人称代词、物主代词、反身代词学习</h1>
      <p>掌握英文中三种代词的用法和区别，提高语法准确性</p>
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
        
        <!-- 核心概念 -->
        <div class="core-concept">
          <div class="concept-card">
            <h3>🏷️ 人称代词 (Personal Pronouns)</h3>
            <p class="concept-text">代替人或事物，避免重复，分为主格和宾格</p>
            <div class="pronoun-table">
              <div class="table-header">
                <div class="table-cell">人称</div>
                <div class="table-cell">主格</div>
                <div class="table-cell">宾格</div>
                <div class="table-cell">例句</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第一人称单数</div>
                <div class="table-cell"><strong>I</strong></div>
                <div class="table-cell"><strong>me</strong></div>
                <div class="table-cell">I like apples. / He likes me.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第二人称单数</div>
                <div class="table-cell"><strong>you</strong></div>
                <div class="table-cell"><strong>you</strong></div>
                <div class="table-cell">You are kind. / I love you.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(男)</div>
                <div class="table-cell"><strong>he</strong></div>
                <div class="table-cell"><strong>him</strong></div>
                <div class="table-cell">He is tall. / I know him.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(女)</div>
                <div class="table-cell"><strong>she</strong></div>
                <div class="table-cell"><strong>her</strong></div>
                <div class="table-cell">She sings well. / I like her.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(物)</div>
                <div class="table-cell"><strong>it</strong></div>
                <div class="table-cell"><strong>it</strong></div>
                <div class="table-cell">It is big. / I want it.</div>
              </div>
            </div>
          </div>
          
          <div class="concept-card">
            <h3>🔑 物主代词 (Possessive Pronouns)</h3>
            <p class="concept-text">表示所属关系，分为形容词性和名词性</p>
            <div class="pronoun-table">
              <div class="table-header">
                <div class="table-cell">人称</div>
                <div class="table-cell">形容词性</div>
                <div class="table-cell">名词性</div>
                <div class="table-cell">例句</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第一人称单数</div>
                <div class="table-cell"><strong>my</strong></div>
                <div class="table-cell"><strong>mine</strong></div>
                <div class="table-cell">This is my book. / The book is mine.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第二人称单数</div>
                <div class="table-cell"><strong>your</strong></div>
                <div class="table-cell"><strong>yours</strong></div>
                <div class="table-cell">Your car is nice. / The car is yours.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(男)</div>
                <div class="table-cell"><strong>his</strong></div>
                <div class="table-cell"><strong>his</strong></div>
                <div class="table-cell">His bike is new. / The bike is his.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(女)</div>
                <div class="table-cell"><strong>her</strong></div>
                <div class="table-cell"><strong>hers</strong></div>
                <div class="table-cell">Her bag is red. / The bag is hers.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(物)</div>
                <div class="table-cell"><strong>its</strong></div>
                <div class="table-cell"><strong>-</strong></div>
                <div class="table-cell">The dog wags its tail. (无名词性)</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 反身代词 -->
        <div class="reflexive-section">
          <div class="concept-card">
            <h3>🪞 反身代词 (Reflexive Pronouns)</h3>
            <p class="concept-text">主语和宾语是同一人或事物，表示"自己"</p>
            <div class="pronoun-table">
              <div class="table-header">
                <div class="table-cell">人称</div>
                <div class="table-cell">反身代词</div>
                <div class="table-cell">用法</div>
                <div class="table-cell">例句</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第一人称单数</div>
                <div class="table-cell"><strong>myself</strong></div>
                <div class="table-cell">主宾同一人</div>
                <div class="table-cell">I hurt myself yesterday.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第二人称单数</div>
                <div class="table-cell"><strong>yourself</strong></div>
                <div class="table-cell">主宾同一人</div>
                <div class="table-cell">Be careful with yourself.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(男)</div>
                <div class="table-cell"><strong>himself</strong></div>
                <div class="table-cell">主宾同一人</div>
                <div class="table-cell">He taught himself English.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(女)</div>
                <div class="table-cell"><strong>herself</strong></div>
                <div class="table-cell">主宾同一人</div>
                <div class="table-cell">She made it herself.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称单数(物)</div>
                <div class="table-cell"><strong>itself</strong></div>
                <div class="table-cell">主宾同一物</div>
                <div class="table-cell">The cat cleaned itself.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第一人称复数</div>
                <div class="table-cell"><strong>ourselves</strong></div>
                <div class="table-cell">主宾同一组</div>
                <div class="table-cell">We enjoyed ourselves.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第二人称复数</div>
                <div class="table-cell"><strong>yourselves</strong></div>
                <div class="table-cell">主宾同一组</div>
                <div class="table-cell">Help yourselves to food.</div>
              </div>
              <div class="table-row">
                <div class="table-cell">第三人称复数</div>
                <div class="table-cell"><strong>themselves</strong></div>
                <div class="table-cell">主宾同一组</div>
                <div class="table-cell">They helped themselves.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 用法规则 -->
        <div class="usage-rules">
          <h3>📋 重要用法规则</h3>
          <div class="rule-card">
            <h4>1. 形容词性物主代词 vs 名词性物主代词</h4>
            <div class="rule-content">
              <p><strong>形容词性</strong>：后面必须接名词 (my book, your car)</p>
              <p><strong>名词性</strong>：后面不能接名词，单独使用 (mine, yours)</p>
              <div class="example">
                <p>❌ This book is my. (错误)</p>
                <p>✅ This book is mine. (正确)</p>
                <p>✅ This is my book. (正确)</p>
              </div>
            </div>
          </div>

          <div class="rule-card">
            <h4>2. 反身代词的使用条件</h4>
            <div class="rule-content">
              <p><strong>主语和宾语必须是同一人或事物</strong></p>
              <div class="example">
                <p>✅ I saw myself in the mirror. (我自己)</p>
                <p>❌ I saw me in the mirror. (错误)</p>
                <p>✅ He hurt himself. (他自己)</p>
                <p>❌ He hurt him. (指另一个人)</p>
              </div>
            </div>
          </div>

          <div class="rule-card">
            <h4>3. 常见错误对比</h4>
            <div class="rule-content">
              <div class="error-comparison">
                <div class="error-item">
                  <p><strong>错误</strong>：He is taller than me.</p>
                  <p><strong>正确</strong>：He is taller than I (am).</p>
                </div>
                <div class="error-item">
                  <p><strong>错误</strong>：Between you and I.</p>
                  <p><strong>正确</strong>：Between you and me.</p>
                </div>
                <div class="error-item">
                  <p><strong>错误</strong>：She gave it to himself.</p>
                  <p><strong>正确</strong>：She gave it to herself.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 图例部分 -->
      <section v-if="activeTab === 'chart'" class="chart-section">
        <h2>图例对比</h2>
        
        <div class="chart-container">
          <!-- 三种代词对比图 -->
          <div class="comparison-chart">
            <h3>三种代词关系图</h3>
            <div class="pronoun-comparison">
              <div class="pronoun-type">
                <h4>人称代词</h4>
                <div class="pronoun-flow">
                  <div class="flow-item">I</div>
                  <div class="arrow">→</div>
                  <div class="flow-item">me</div>
                </div>
                <p class="pronoun-desc">主格 → 宾格</p>
              </div>
              
              <div class="pronoun-type">
                <h4>物主代词</h4>
                <div class="pronoun-flow">
                  <div class="flow-item">my</div>
                  <div class="arrow">→</div>
                  <div class="flow-item">mine</div>
                </div>
                <p class="pronoun-desc">形容词性 → 名词性</p>
              </div>
              
              <div class="pronoun-type">
                <h4>反身代词</h4>
                <div class="pronoun-flow">
                  <div class="flow-item">I</div>
                  <div class="arrow">→</div>
                  <div class="flow-item">myself</div>
                </div>
                <p class="pronoun-desc">主语 → 反身</p>
              </div>
            </div>
          </div>

          <!-- 完整对照表 -->
          <div class="complete-table">
            <h3>完整对照表</h3>
            <div class="complete-pronoun-table">
              <div class="table-header">
                <div class="table-cell">人称</div>
                <div class="table-cell">人称代词<br>主格/宾格</div>
                <div class="table-cell">物主代词<br>形容词/名词</div>
                <div class="table-cell">反身代词</div>
              </div>
              <div class="table-row" v-for="item in completePronounTable" :key="item.person">
                <div class="table-cell">{{ item.person }}</div>
                <div class="table-cell">
                  <span class="pronoun-main">{{ item.personalSubject }}</span>
                  /
                  <span class="pronoun-sub">{{ item.personalObject }}</span>
                </div>
                <div class="table-cell">
                  <span class="pronoun-main">{{ item.possessiveAdj }}</span>
                  /
                  <span class="pronoun-sub">{{ item.possessiveNoun }}</span>
                </div>
                <div class="table-cell"><span class="pronoun-main">{{ item.reflexive }}</span></div>
              </div>
            </div>
          </div>

          <!-- 使用场景图 -->
          <div class="usage-scenarios">
            <h3>使用场景对比</h3>
            <div class="scenario-cards">
              <div class="scenario-card">
                <h4>主语位置</h4>
                <div class="example-sentence">
                  <span class="highlight">I</span> love <span class="highlight">my</span> family.
                </div>
                <p class="scenario-desc">主格人称代词 + 形容词性物主代词</p>
              </div>
              
              <div class="scenario-card">
                <h4>宾语位置</h4>
                <div class="example-sentence">
                  She gave <span class="highlight">me</span> <span class="highlight">mine</span>.
                </div>
                <p class="scenario-desc">宾格人称代词 + 名词性物主代词</p>
              </div>
              
              <div class="scenario-card">
                <h4>反身用法</h4>
                <div class="example-sentence">
                  I hurt <span class="highlight">myself</span>.
                </div>
                <p class="scenario-desc">反身代词表示主宾同一人</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 练习部分 -->
      <section v-if="activeTab === 'practice'" class="practice-section">
        <h2>练习题</h2>
        <div class="practice-controls">
          <button @click="generateNewQuestions" class="btn-primary">生成新题目</button>
          <button @click="submitAnswers" class="btn-success">提交答案</button>
          <button @click="resetAndGenerateNew" class="btn-secondary">重置</button>
        </div>

        <div class="questions-container">
          <div 
            v-for="(question, index) in displayedQuestions" 
            :key="question.id"
            class="question-card"
          >
            <div class="question-header">
              <span class="question-number">题目 {{ index + 1 }}</span>
              <span 
                class="question-status"
                :class="question.status"
              >
                {{ getQuestionStatusText(question.status) }}
              </span>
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
                  selected: question.selectedAnswer === option,
                  correct: question.showResult && option === question.correctAnswer,
                  incorrect: question.showResult && question.selectedAnswer === option && option !== question.correctAnswer
                }"
              >
                <input 
                  type="radio" 
                  :name="'question-' + question.id"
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
import { useRouter } from 'vue-router'
import { generateQuestions } from '../data/pronounQuestions.js'

export default {
  name: 'PronounLearning',
  setup() {
    const router = useRouter()
    const allQuestions = ref([])
    const displayedQuestions = ref([])
    const showScore = ref(false)
    const activeTab = ref('explanation')
    
    const tabs = [
      { id: 'explanation', name: '用法解释' },
      { id: 'chart', name: '图例' },
      { id: 'practice', name: '练习' }
    ]

    const completePronounTable = [
      { person: '第一人称单数', personalSubject: 'I', personalObject: 'me', possessiveAdj: 'my', possessiveNoun: 'mine', reflexive: 'myself' },
      { person: '第二人称单数', personalSubject: 'you', personalObject: 'you', possessiveAdj: 'your', possessiveNoun: 'yours', reflexive: 'yourself' },
      { person: '第三人称单数(男)', personalSubject: 'he', personalObject: 'him', possessiveAdj: 'his', possessiveNoun: 'his', reflexive: 'himself' },
      { person: '第三人称单数(女)', personalSubject: 'she', personalObject: 'her', possessiveAdj: 'her', possessiveNoun: 'hers', reflexive: 'herself' },
      { person: '第三人称单数(物)', personalSubject: 'it', personalObject: 'it', possessiveAdj: 'its', possessiveNoun: '-', reflexive: 'itself' },
      { person: '第一人称复数', personalSubject: 'we', personalObject: 'us', possessiveAdj: 'our', possessiveNoun: 'ours', reflexive: 'ourselves' },
      { person: '第二人称复数', personalSubject: 'you', personalObject: 'you', possessiveAdj: 'your', possessiveNoun: 'yours', reflexive: 'yourselves' },
      { person: '第三人称复数', personalSubject: 'they', personalObject: 'them', possessiveAdj: 'their', possessiveNoun: 'theirs', reflexive: 'themselves' }
    ]

    const goBack = () => {
      router.push('/')
    }



    // 获取问题状态文本
    const getQuestionStatusText = (status) => {
      switch (status) {
        case 'unanswered': return '未作答'
        case 'answered': return '已作答'
        case 'correct': return '正确'
        case 'incorrect': return '错误'
        default: return '未作答'
      }
    }

    // 生成随机题目
    const generateRandomQuestions = () => {
      const shuffled = [...allQuestions.value].sort(() => Math.random() - 0.5)
      displayedQuestions.value = shuffled.slice(0, 6).map(q => ({
        ...q,
        selectedAnswer: null,
        status: 'unanswered',
        isCorrect: false,
        showResult: false
      }))
      showScore.value = false
    }

    // 生成新的题目
    const generateNewQuestions = () => {
      // 随机选择6道题
      const shuffled = [...allQuestions.value].sort(() => 0.5 - Math.random())
      displayedQuestions.value = shuffled.slice(0, 6).map(q => ({
        ...q,
        selectedAnswer: null,
        showResult: false,
        isCorrect: false,
        status: 'unanswered'
      }))
      showScore.value = false
    }

    // 选择答案
    const selectAnswer = (question, option) => {
      if (question.status === 'answered') return
      question.selectedAnswer = option
    }

    // 重置测验
    const resetQuiz = () => {
      displayedQuestions.value.forEach(question => {
        question.selectedAnswer = null
        question.status = 'unanswered'
        question.isCorrect = false
        question.showResult = false
      })
      showScore.value = false
    }

    // 重置并生成新题目
    const resetAndGenerateNew = () => {
      resetQuiz()
      generateNewQuestions()
    }

    // 提交答案
    const submitAnswers = () => {
      displayedQuestions.value.forEach(question => {
        if (question.selectedAnswer) {
          question.status = 'answered'
          question.isCorrect = question.selectedAnswer === question.correctAnswer
          question.showResult = true
        } else {
          // 对于未回答的题目，标记为未回答状态
          question.showResult = true
          question.isCorrect = false
          question.status = 'unanswered'
        }
      })
      showScore.value = true
    }

    // 计算属性
    const allQuestionsAnswered = computed(() => {
      return displayedQuestions.value.every(q => q.selectedAnswer !== null)
    })

    const correctCount = computed(() => {
      return displayedQuestions.value.filter(q => q.isCorrect).length
    })

    // 初始化
    onMounted(() => {
      allQuestions.value = generateQuestions()
      generateNewQuestions()
    })

    return {
      activeTab,
      tabs,
      completePronounTable,
      displayedQuestions,
      showScore,
      allQuestionsAnswered,
      correctCount,
      generateRandomQuestions,
      generateNewQuestions,
      selectAnswer,
      submitAnswers,
      resetQuiz,
      resetAndGenerateNew,
      goBack,
      getQuestionStatusText
    }
  }
}
</script>

<style src="@/assets/css/common.css"></style>
<style src="@/assets/css/pages/PronounLearning.css"></style>
