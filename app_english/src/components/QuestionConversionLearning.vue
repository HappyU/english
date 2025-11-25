<template>
  <div class="question-conversion-learning">
    <header class="header">
      <h1>一般疑问句 vs 特殊疑问句</h1>
      <p>掌握疑问句类型转换的方法和技巧</p>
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
          <div class="concept-card general-concept">
            <h3>💡 一般疑问句 (Yes/No Questions)</h3>
            <p class="concept-text">
              <strong>用Yes或No回答的疑问句，通常将be动词、助动词或情态动词提到句首。</strong>
            </p>
            <ul class="concept-list">
              <li>结构：<strong>Be动词/助动词/情态动词 + 主语 + 其他？</strong></li>
              <li>例句：<strong>Is</strong> he a teacher? (他是老师吗？)</li>
              <li>回答：Yes, he is. / No, he isn't.</li>
            </ul>
          </div>
          
          <div class="concept-card special-concept">
            <h3>💡 特殊疑问句 (Wh- Questions)</h3>
            <p class="concept-text">
              <strong>用疑问词开头，询问具体信息，不能用Yes/No回答。</strong>
            </p>
            <ul class="concept-list">
              <li>结构：<strong>疑问词 + be动词/助动词 + 主语 + 其他？</strong></li>
              <li>例句：<strong>What</strong> is he? (他是做什么的？)</li>
              <li>回答：He is a teacher. (具体信息)</li>
            </ul>
          </div>
        </div>
        
        <div class="preposition-cards">
          <div class="preposition-card">
            <h3 class="question-words-title">常用疑问词</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>询问人物</h4>
                <ul>
                  <li><strong>Who</strong> - 谁（询问人物身份）</li>
                  <li><strong>Whose</strong> - 谁的（询问所属关系）</li>
                  <li>例：Who is that man? 那个人是谁？</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>询问事物</h4>
                <ul>
                  <li><strong>What</strong> - 什么（询问事物、职业、活动等）</li>
                  <li><strong>Which</strong> - 哪一个（在特定范围内选择）</li>
                  <li>例：What is this? 这是什么？</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card">
            <h3 class="time-place-title">时间地点疑问词</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>询问时间</h4>
                <ul>
                  <li><strong>When</strong> - 什么时候</li>
                  <li>例：When did you arrive? 你什么时候到的？</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>询问地点</h4>
                <ul>
                  <li><strong>Where</strong> - 哪里</li>
                  <li>例：Where do you live? 你住哪里？</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>询问原因</h4>
                <ul>
                  <li><strong>Why</strong> - 为什么</li>
                  <li>例：Why are you late? 你为什么迟到？</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="preposition-card">
            <h3 class="how-title">How系列疑问词</h3>
            <div class="usage-list">
              <div class="usage-item">
                <h4>基本用法</h4>
                <ul>
                  <li><strong>How</strong> - 怎么样（方式、状态）</li>
                  <li><strong>How many</strong> - 多少（可数名词）</li>
                  <li><strong>How much</strong> - 多少（不可数名词/价格）</li>
                </ul>
              </div>
              <div class="usage-item">
                <h4>扩展用法</h4>
                <ul>
                  <li><strong>How old</strong> - 多大（年龄）</li>
                  <li><strong>How long</strong> - 多久（时长）</li>
                  <li><strong>How often</strong> - 多久一次（频率）</li>
                  <li><strong>How far</strong> - 多远（距离）</li>
                  <li><strong>How tall/big</strong> - 多高/多大（尺寸）</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 图表部分 -->
      <section v-if="activeTab === 'chart'" class="chart-section">
        <h2>疑问句转换对比图</h2>
        <div class="chart-container">
          <div class="chart">
            <h3>一般疑问句 → 特殊疑问句转换规则</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell label-cell">询问内容</div>
                <div class="chart-cell">疑问词</div>
                <div class="chart-cell">一般疑问句</div>
                <div class="chart-cell">特殊疑问句</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">人物</div>
                <div class="chart-cell">Who</div>
                <div class="chart-cell">Is he a teacher?</div>
                <div class="chart-cell"><strong>Who</strong> is a teacher?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">事物</div>
                <div class="chart-cell">What</div>
                <div class="chart-cell">Is this a pen?</div>
                <div class="chart-cell"><strong>What</strong> is this?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">地点</div>
                <div class="chart-cell">Where</div>
                <div class="chart-cell">Does she live in Beijing?</div>
                <div class="chart-cell"><strong>Where</strong> does she live?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">时间</div>
                <div class="chart-cell">When</div>
                <div class="chart-cell">Does he get up at 7?</div>
                <div class="chart-cell"><strong>When</strong> does he get up?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">原因</div>
                <div class="chart-cell">Why</div>
                <div class="chart-cell">Is he late?</div>
                <div class="chart-cell"><strong>Why</strong> is he late?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">方式</div>
                <div class="chart-cell">How</div>
                <div class="chart-cell">Does she go by bus?</div>
                <div class="chart-cell"><strong>How</strong> does she go to school?</div>
              </div>
            </div>
          </div>

          <div class="chart">
            <h3>疑问词详细分类</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell label-cell">疑问词</div>
                <div class="chart-cell">中文含义</div>
                <div class="chart-cell">询问内容</div>
                <div class="chart-cell">例句</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">Who</div>
                <div class="chart-cell">谁</div>
                <div class="chart-cell">人物身份</div>
                <div class="chart-cell">Who is that girl?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">What</div>
                <div class="chart-cell">什么</div>
                <div class="chart-cell">事物/活动</div>
                <div class="chart-cell">What are you doing?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">Where</div>
                <div class="chart-cell">哪里</div>
                <div class="chart-cell">地点/位置</div>
                <div class="chart-cell">Where is the library?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">When</div>
                <div class="chart-cell">什么时候</div>
                <div class="chart-cell">时间</div>
                <div class="chart-cell">When will you come?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">Why</div>
                <div class="chart-cell">为什么</div>
                <div class="chart-cell">原因</div>
                <div class="chart-cell">Why do you like it?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How</div>
                <div class="chart-cell">怎么样</div>
                <div class="chart-cell">方式/状态</div>
                <div class="chart-cell">How are you?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">Which</div>
                <div class="chart-cell">哪一个</div>
                <div class="chart-cell">特定选择</div>
                <div class="chart-cell">Which book do you want?</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">Whose</div>
                <div class="chart-cell">谁的</div>
                <div class="chart-cell">所属关系</div>
                <div class="chart-cell">Whose pen is this?</div>
              </div>
            </div>
          </div>

          <div class="chart">
            <h3>How系列疑问词用法</h3>
            <div class="chart-table">
              <div class="chart-row header">
                <div class="chart-cell label-cell">疑问词</div>
                <div class="chart-cell">询问内容</div>
                <div class="chart-cell">例句</div>
                <div class="chart-cell">回答示例</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How many</div>
                <div class="chart-cell">数量（可数）</div>
                <div class="chart-cell">How many books do you have?</div>
                <div class="chart-cell">I have five books.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How much</div>
                <div class="chart-cell">数量（不可数）/价格</div>
                <div class="chart-cell">How much is it?</div>
                <div class="chart-cell">It's 20 dollars.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How old</div>
                <div class="chart-cell">年龄</div>
                <div class="chart-cell">How old are you?</div>
                <div class="chart-cell">I'm 25 years old.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How long</div>
                <div class="chart-cell">时长</div>
                <div class="chart-cell">How long does it take?</div>
                <div class="chart-cell">It takes 2 hours.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How often</div>
                <div class="chart-cell">频率</div>
                <div class="chart-cell">How often do you exercise?</div>
                <div class="chart-cell">Three times a week.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How far</div>
                <div class="chart-cell">距离</div>
                <div class="chart-cell">How far is it?</div>
                <div class="chart-cell">It's 5 kilometers.</div>
              </div>
              <div class="chart-row">
                <div class="chart-cell label-cell">How tall</div>
                <div class="chart-cell">高度</div>
                <div class="chart-cell">How tall is he?</div>
                <div class="chart-cell">He is 180cm tall.</div>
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
import { ref, computed, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import { generateQuestionConversionQuestions } from '../data/questionConversionQuestions'

export default {
  name: 'QuestionConversionLearning',
  setup() {
    const router = useRouter()
    const currentQuestions = ref([])
    const questionBank = ref([])
    const activeTab = ref('explanation')
    
    // 注入侧边栏控制方法
    const sidebarControl = inject('sidebarControl')
    
    const tabs = [
      { id: 'explanation', name: '用法解释' },
      { id: 'chart', name: '图例' },
      { id: 'practice', name: '练习' }
    ]

    const goBack = () => {
      // 展开侧边栏
      if (sidebarControl && sidebarControl.expandSidebar) {
        sidebarControl.expandSidebar()
      }
      router.push('/')
    }
    
    const generateQuestionBank = () => {
      return generateQuestionConversionQuestions()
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
      tabs,
      goBack
    }
  }
}
</script>

<style scoped src="@/assets/css/common.css"></style>
<style scoped src="@/assets/css/pages/QuestionConversionLearning.css"></style>
