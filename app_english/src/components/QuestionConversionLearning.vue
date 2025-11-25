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

<style scoped>
.question-conversion-learning {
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

.back-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #3498db;
  cursor: pointer;
  font-size: 16px;
  margin: 0 0 16px -20px;
  padding: 0;
  transition: all 0.2s ease;
}

.back-button:hover {
  color: #2980b9;
}

.back-button svg {
  width: 20px;
  height: 20px;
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

.general-concept {
  background: linear-gradient(135deg, #a8c0ff 0%, #3f5efb 100%);
}

.special-concept {
  background: linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%);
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

.question-words-title {
  color: #9b59b6;
  background-color: #f4ecf7;
}

.time-place-title {
  color: #16a085;
  background-color: #e8f8f5;
}

.how-title {
  color: #e67e22;
  background-color: #fef5e7;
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
  .question-conversion-learning {
    transition: all 0.3s ease;
  }
  
  /* 当侧边栏收起时，主内容区域扩大 */
  .app-container:has(.sidebar.collapsed) .question-conversion-learning {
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
