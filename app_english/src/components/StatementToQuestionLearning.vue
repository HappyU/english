<template>
  <div class="statement-to-question-learning">
    <header class="header">
      
      <h1>肯定句变特殊疑问句学习</h1>
      <p>掌握如何将肯定句转换为特殊疑问句，学会疑问词的正确使用</p>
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
          <div class="concept-card transform-concept">
            <h3>💡 肯定句变特殊疑问句的转换规律</h3>
            <p class="concept-text">
              <strong>一定 → 二去 → 三变 → 四注意</strong>
            </p>
            <ul class="concept-list">
              <li><strong>一定</strong>：确定特殊疑问词（Who/What/Where/When/Why/How等）</li>
              <li><strong>二去</strong>：去掉划线部分</li>
              <li><strong>三变</strong>：剩下的部分变一般疑问句</li>
              <li><strong>四注意</strong>：变一般疑问句时的规则
                <ul style="margin-top: 8px; padding-left: 20px;">
                  <li>有 be，提 be（am/is/are/was/were 提到主语前）</li>
                  <li>有情态动词，提情态（can/will/must/should 等提前）</li>
                  <li>无 be，提 do（用 do/does/did，动词变原形）</li>
                  <li><strong>I 变 you，we 变 you，my 变 your，some 变 any</strong>（人称代词和限定词转换）</li>
                </ul>
              </li>
            </ul>
          </div>
          
          <div class="concept-card conversion-concept">
            <h3>🔄 重要转换规则</h3>
            <p class="concept-text">
              <strong>第一人称 → 第二人称 | 肯定 → 否定</strong>
            </p>
            <ul class="concept-list">
              <li><strong>人称代词转换</strong>：I → you, we → you, me → you, us → you</li>
              <li><strong>物主代词转换</strong>：my → your, our → your</li>
              <li><strong>限定词转换</strong>：some → any, something → anything, someone → anyone</li>
              <li><strong>转换原理</strong>：疑问句是对听话人（你）提问，所以第一人称要转为第二人称</li>
            </ul>
          </div>
        </div>

        <!-- 转换规律 -->
        <div class="rules-section">
          <h2>📌 转换规律详解（一定、二去、三变、四注意）</h2>
          
          <div class="rule-card">
            <h4>第一步：一定（确定特殊疑问词）</h4>
            <div class="rule-content">
              <p><strong>根据划线部分的类型，确定使用哪个疑问词</strong></p>
              <div class="example">
                <div class="example-item">
                  <span class="label">例句：</span>
                  <span class="content">She lives&nbsp;<u>in Beijing</u>&nbsp;.</span>
                </div>
                <div class="example-item">
                  <span class="label">分析：</span>
                  <span class="content">划线部分是地点 → 确定用 <strong>Where</strong></span>
                </div>
                <div class="example-note">💡 常用疑问词：Who(谁)、What(什么)、Where(哪里)、When(何时)、Why(为何)、How(如何)</div>
              </div>
            </div>
          </div>

          <div class="rule-card">
            <h4>第二步：二去（去掉划线部分）</h4>
            <div class="rule-content">
              <p><strong>将句子中的划线部分去掉</strong></p>
              <div class="example">
                <div class="example-item">
                  <span class="label">原句：</span>
                  <span class="content">She lives&nbsp;<u>in Beijing</u>&nbsp;.</span>
                </div>
                <div class="example-item">
                  <span class="label">去掉后：</span>
                  <span class="content">She lives ___.</span>
                </div>
                <div class="example-note">💡 划线部分就是特殊疑问句要询问的内容，所以要去掉</div>
              </div>
            </div>
          </div>

          <div class="rule-card">
            <h4>第三步：三变（剩下部分变一般疑问句）</h4>
            <div class="rule-content">
              <p><strong>将去掉划线部分后的句子变成一般疑问句</strong></p>
              <div class="example">
                <div class="example-item">
                  <span class="label">去掉后：</span>
                  <span class="content">She lives ___.</span>
                </div>
                <div class="example-item">
                  <span class="label">变一般疑问句：</span>
                  <span class="content">Does she live ___?</span>
                </div>
                <div class="example-note">💡 原句是实义动词lives，所以用助动词does提前，动词变原形live</div>
              </div>
            </div>
          </div>

          <div class="rule-card">
            <h4>第四步：四注意（变一般疑问句的规则）</h4>
            <div class="rule-content">
              <div class="sub-rule">
                <h5>① 有 be，提 be</h5>
                <div class="example">
                  <div class="example-item">
                    <span class="label">肯定句：</span>
                    <span class="content">He&nbsp;<u>is</u>&nbsp;a teacher.</span>
                  </div>
                  <div class="example-item">
                    <span class="label">变疑问句：</span>
                    <span class="content"><strong>Is</strong> he a teacher?</span>
                  </div>
                  <div class="example-note">💡 be动词（am/is/are/was/were）直接提到主语前</div>
                </div>
              </div>

              <div class="sub-rule">
                <h5>② 有情态动词，提情态</h5>
                <div class="example">
                  <div class="example-item">
                    <span class="label">肯定句：</span>
                    <span class="content">She&nbsp;<u>can</u>&nbsp;swim.</span>
                  </div>
                  <div class="example-item">
                    <span class="label">变疑问句：</span>
                    <span class="content"><strong>Can</strong> she swim?</span>
                  </div>
                  <div class="example-note">💡 情态动词（can/will/must/should等）直接提前</div>
                </div>
              </div>

              <div class="sub-rule">
                <h5>③ 无 be，提 do</h5>
                <div class="example">
                  <div class="example-item">
                    <span class="label">肯定句：</span>
                    <span class="content">He&nbsp;<u>likes</u>&nbsp;music.</span>
                  </div>
                  <div class="example-item">
                    <span class="label">变疑问句：</span>
                    <span class="content"><strong>Does</strong> he <strong>like</strong> music?</span>
                  </div>
                  <div class="example-note">💡 实义动词用do/does/did帮助，原动词变原形</div>
                </div>
              </div>

              <div class="sub-rule">
                <h5>④ I 变 you（人称代词转换）</h5>
                <div class="example">
                  <div class="example-item">
                    <span class="label">肯定句：</span>
                    <span class="content">&nbsp;<u>I</u>&nbsp;like apples.</span>
                  </div>
                  <div class="example-item">
                    <span class="label">变疑问句：</span>
                    <span class="content">Do <strong>you</strong> like apples?</span>
                  </div>
                  <div class="example-note">💡 I→you, my→your, me→you, we→you 等人称转换</div>
                </div>
              </div>

              <div class="sub-rule">
                <h5>⑤ 人称代词和限定词转换表</h5>
                <div class="conversion-table">
                  <div class="table-row header">
                    <div class="table-cell">肯定句中</div>
                    <div class="table-cell">疑问句中</div>
                    <div class="table-cell">例句</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>I</strong></div>
                    <div class="table-cell"><strong>you</strong></div>
                    <div class="table-cell">&nbsp;<u>I</u>&nbsp;am happy → Are <strong>you</strong> happy?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>we</strong></div>
                    <div class="table-cell"><strong>you</strong></div>
                    <div class="table-cell">&nbsp;<u>We</u>&nbsp;like music → Do <strong>you</strong> like music?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>my</strong></div>
                    <div class="table-cell"><strong>your</strong></div>
                    <div class="table-cell">This is&nbsp;<u>my</u>&nbsp;book → Is this&nbsp;<strong>your</strong>&nbsp;book?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>our</strong></div>
                    <div class="table-cell"><strong>your</strong></div>
                    <div class="table-cell">&nbsp;<u>Our</u>&nbsp;teacher is kind → Is&nbsp;<strong>your</strong>&nbsp;teacher kind?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>me</strong></div>
                    <div class="table-cell"><strong>you</strong></div>
                    <div class="table-cell">He knows&nbsp;<u>me</u>&nbsp;→ Does he know&nbsp;<strong>you</strong>?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>us</strong></div>
                    <div class="table-cell"><strong>you</strong></div>
                    <div class="table-cell">She helps&nbsp;<u>us</u>&nbsp;→ Does she help&nbsp;<strong>you</strong>?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>some</strong></div>
                    <div class="table-cell"><strong>any</strong></div>
                    <div class="table-cell">I have&nbsp;<u>some</u>&nbsp;books → Do you have&nbsp;<strong>any</strong>&nbsp;books?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>something</strong></div>
                    <div class="table-cell"><strong>anything</strong></div>
                    <div class="table-cell">He wants&nbsp;<u>something</u>&nbsp;→ Does he want&nbsp;<strong>anything</strong>?</div>
                  </div>
                  <div class="table-row">
                    <div class="table-cell"><strong>someone</strong></div>
                    <div class="table-cell"><strong>anyone</strong></div>
                    <div class="table-cell">&nbsp;<u>Someone</u>&nbsp;is coming → Is&nbsp;<strong>anyone</strong>&nbsp;coming?</div>
                  </div>
                </div>
                <div class="conversion-note">
                  💡 <strong>重要说明</strong>：当原句的主语或宾语是第一人称时，变成疑问句时要转换为第二人称，因为疑问句是对听话人提问。
                </div>
              </div>
            </div>
          </div>

          <div class="rule-card complete-example">
            <h4>完整示例：四步走</h4>
            <div class="rule-content">
              <div class="example">
                <div class="step-demo">
                  <div class="demo-step">
                    <span class="demo-label">原句：</span>
                    <span class="demo-content">She lives&nbsp;<u>in Beijing</u>&nbsp;.</span>
                  </div>
                  <div class="demo-arrow">↓</div>
                  <div class="demo-step">
                    <span class="demo-label">一定：</span>
                    <span class="demo-content">划线部分是地点 → 确定用 <strong>Where</strong></span>
                  </div>
                  <div class="demo-arrow">↓</div>
                  <div class="demo-step">
                    <span class="demo-label">二去：</span>
                    <span class="demo-content">She lives ___.</span>
                  </div>
                  <div class="demo-arrow">↓</div>
                  <div class="demo-step">
                    <span class="demo-label">三变：</span>
                    <span class="demo-content"><strong>Does</strong> she <strong>live</strong> ___?（无be提do）</span>
                  </div>
                  <div class="demo-arrow">↓</div>
                  <div class="demo-step result">
                    <span class="demo-label">完成：</span>
                    <span class="demo-content"><strong>Where does she live?</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 图表部分 -->
      <section v-if="activeTab === 'chart'" class="chart-section">
        <h2>用法对比图</h2>
        
        <!-- 疑问词选择对照表 -->
        <div class="preposition-card">
          <h3>疑问词选择对照表</h3>
          <div class="chart-table">
            <div class="chart-row header">
              <div class="chart-cell label-cell">提问对象</div>
              <div class="chart-cell">疑问词</div>
              <div class="chart-cell">例句（肯定句）</div>
              <div class="chart-cell">例句（特殊疑问句）</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">人物</div>
              <div class="chart-cell">Who</div>
              <div class="chart-cell">&nbsp;<u>Tom</u>&nbsp;likes music.</div>
              <div class="chart-cell"><strong>Who</strong> likes music?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">事物</div>
              <div class="chart-cell">What</div>
              <div class="chart-cell">This is&nbsp;<u>a pen</u>&nbsp;.</div>
              <div class="chart-cell"><strong>What</strong> is this?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">地点</div>
              <div class="chart-cell">Where</div>
              <div class="chart-cell">She lives&nbsp;<u>in Beijing</u>&nbsp;.</div>
              <div class="chart-cell"><strong>Where</strong> does she live?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">时间</div>
              <div class="chart-cell">When</div>
              <div class="chart-cell">He gets up&nbsp;<u>at 7</u>&nbsp;.</div>
              <div class="chart-cell"><strong>When</strong> does he get up?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">原因</div>
              <div class="chart-cell">Why</div>
              <div class="chart-cell">He is late&nbsp;<u>because of traffic</u>&nbsp;.</div>
              <div class="chart-cell"><strong>Why</strong> is he late?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">方式</div>
              <div class="chart-cell">How</div>
              <div class="chart-cell">She goes&nbsp;<u>by bus</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How</strong> does she go?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">数量(可数)</div>
              <div class="chart-cell">How many</div>
              <div class="chart-cell">There are&nbsp;<u>5 books</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How many books</strong> are there?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">数量/价格</div>
              <div class="chart-cell">How much</div>
              <div class="chart-cell">It costs&nbsp;<u>$20</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How much</strong> does it cost?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">频率</div>
              <div class="chart-cell">How often</div>
              <div class="chart-cell">He exercises&nbsp;<u>3 times a week</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How often</strong> does he exercise?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">时长</div>
              <div class="chart-cell">How long</div>
              <div class="chart-cell">It lasts&nbsp;<u>2 hours</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How long</strong> does it last?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">距离</div>
              <div class="chart-cell">How far</div>
              <div class="chart-cell">It's&nbsp;<u>5 km</u>&nbsp;away.</div>
              <div class="chart-cell"><strong>How far</strong> is it?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">年龄</div>
              <div class="chart-cell">How old</div>
              <div class="chart-cell">She is&nbsp;<u>25</u>&nbsp;.</div>
              <div class="chart-cell"><strong>How old</strong> is she?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">所属</div>
              <div class="chart-cell">Whose</div>
              <div class="chart-cell">This is&nbsp;<u>Tom's</u>&nbsp;book.</div>
              <div class="chart-cell"><strong>Whose book</strong> is this?</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">选择</div>
              <div class="chart-cell">Which</div>
              <div class="chart-cell">I like&nbsp;<u>the blue one</u>&nbsp;.</div>
              <div class="chart-cell"><strong>Which one</strong> do you like?</div>
            </div>
          </div>
        </div>

        <!-- 不同时态的转换 -->
        <div class="preposition-card">
          <h3>不同时态的转换方法</h3>
          <div class="chart-table">
            <div class="chart-row header">
              <div class="chart-cell label-cell">时态</div>
              <div class="chart-cell">肯定句</div>
              <div class="chart-cell">特殊疑问句</div>
              <div class="chart-cell">说明</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">一般现在时<br/>(be动词)</div>
              <div class="chart-cell">He&nbsp;<u>is</u>&nbsp;a teacher.</div>
              <div class="chart-cell">What &nbsp;<strong>is</strong>&nbsp; he?</div>
              <div class="chart-cell">be动词直接提前</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">一般现在时<br/>(实义动词)</div>
              <div class="chart-cell">She&nbsp;<u>likes</u>&nbsp;music.</div>
              <div class="chart-cell">What &nbsp;<strong>does</strong>&nbsp; she <strong>&nbsp;like</strong>?</div>
              <div class="chart-cell">用do/does，动词变原形</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">一般过去时<br/>(be动词)</div>
              <div class="chart-cell">He&nbsp;<u>was</u>&nbsp;tired.</div>
              <div class="chart-cell">How &nbsp;<strong>was</strong>&nbsp; he?</div>
              <div class="chart-cell">was/were直接提前</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">一般过去时<br/>(实义动词)</div>
              <div class="chart-cell">She&nbsp;<u>went</u>&nbsp;there.</div>
              <div class="chart-cell">Where &nbsp;<strong>did</strong>&nbsp; she &nbsp;<strong>go</strong>&nbsp;?</div>
              <div class="chart-cell">用did，动词变原形</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">现在进行时</div>
              <div class="chart-cell">He&nbsp;<u>is reading</u>&nbsp;.</div>
              <div class="chart-cell">What &nbsp;<strong>is</strong>&nbsp; he &nbsp;<strong>doing</strong>&nbsp;?</div>
              <div class="chart-cell">be动词提前，保持-ing</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">一般将来时</div>
              <div class="chart-cell">She&nbsp;<u>will go</u>&nbsp;tomorrow.</div>
              <div class="chart-cell">When &nbsp;<strong>will</strong>&nbsp; she &nbsp;<strong>go</strong>&nbsp;?</div>
              <div class="chart-cell">will提前</div>
            </div>
            <div class="chart-row">
              <div class="chart-cell label-cell">现在完成时</div>
              <div class="chart-cell">He&nbsp;<u>has lived</u>&nbsp;here for 5 years.</div>
              <div class="chart-cell">How long &nbsp;<strong>has</strong>&nbsp; he &nbsp;<strong>lived</strong>&nbsp; here?</div>
              <div class="chart-cell">has/have提前</div>
            </div>
          </div>
        </div>

        <!-- 转换步骤流程图 -->
        <div class="preposition-card">
          <h3>转换步骤流程图</h3>
          <div class="flow-chart">
            <div class="flow-step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4>找出划线部分</h4>
                <p>确定要提问的内容</p>
                <div class="step-example">She lives&nbsp;<u>in Beijing</u>&nbsp;.</div>
              </div>
            </div>
            
            <div class="flow-arrow">↓</div>
            
            <div class="flow-step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4>选择疑问词</h4>
                <p>根据划线部分类型选择</p>
                <div class="step-example">in Beijing（地点）→ <strong>Where</strong></div>
              </div>
            </div>
            
            <div class="flow-arrow">↓</div>
            
            <div class="flow-step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4>变疑问句语序</h4>
                <p>助动词/be动词提前</p>
                <div class="step-example">She lives → <strong>does</strong> she <strong>live</strong></div>
              </div>
            </div>
            
            <div class="flow-arrow">↓</div>
            
            <div class="flow-step">
              <div class="step-number">4</div>
              <div class="step-content">
                <h4>去掉划线部分</h4>
                <p>组合成完整疑问句</p>
                <div class="step-example"><strong>Where does she live?</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 练习题部分 -->
      <section v-if="activeTab === 'practice'" class="quiz-section">
        <h2>练习题</h2>
        <div class="quiz-controls">
          <button @click="generateRandomQuestions" class="btn-primary">生成新题目</button>
          <button @click="submitAnswers" class="btn-success">提交答案</button>
          <button @click="generateRandomQuestions" class="btn-secondary">重置</button>
        </div>

        <div class="questions-container">
          <div 
            v-for="(question, index) in displayedQuestions" 
            :key="question.id"
            class="question-card"
            :class="{ 
              'answered': question.status === 'answered',
              'correct': question.isCorrect,
              'incorrect': question.status === 'answered' && !question.isCorrect
            }"
          >
            <div class="question-header">
              <span class="question-number">题目 {{ index + 1 }}</span>
              <span class="question-status" :class="question.status">{{ getQuestionStatusText(question.status) }}</span>
            </div>
            
            <div class="question-text">
              <div class="statement">
                <strong>肯定句：</strong>
                <span v-html="question.statement"></span>
              </div>
              <div class="prompt">
                <strong>提问：</strong>对划线部分 "<span class="underlined-part">{{ question.underlinedPart }}</span>" 进行提问，选择正确的特殊疑问句：
              </div>
            </div>
            
            <div class="options">
              <label 
                v-for="(option, optIndex) in question.questionOptions" 
                :key="optIndex"
                class="option-label"
                :class="{
                  'selected': question.selectedAnswer === option,
                  'correct': question.status === 'answered' && option === question.correctAnswer,
                  'incorrect': question.status === 'answered' && question.selectedAnswer === option && option !== question.correctAnswer
                }"
              >
                <input 
                  type="radio" 
                  :name="`question-${question.id}`" 
                  :value="option" 
                  v-model="question.selectedAnswer"
                  :disabled="question.status === 'answered'"
                >
                {{ option }}
              </label>
            </div>
            
            <div v-if="question.status === 'answered'" class="result-section">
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
import { ref, computed, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import { generateStatementToQuestionData } from '../data/statementToQuestionData'

export default {
  name: 'StatementToQuestionLearning',
  setup() {
    const router = useRouter()
    const allQuestions = ref([])
    const displayedQuestions = ref([])
    const showScore = ref(false)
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

    // 获取问题状态文本
    const getQuestionStatusText = (status) => {
      switch (status) {
        case 'unanswered':
          return '未作答'
        case 'answered':
          return '已作答'
        default:
          return '未作答'
      }
    }

    // 生成随机题目
    const generateRandomQuestions = () => {
      const shuffled = [...allQuestions.value].sort(() => Math.random() - 0.5)
      displayedQuestions.value = shuffled.slice(0, 6).map(q => ({
        ...q,
        selectedAnswer: null,
        status: 'unanswered',
        isCorrect: false
      }))
      showScore.value = false
    }

    // 选择答案
    const selectAnswer = (question, option) => {
      if (question.status === 'answered') return
      question.selectedAnswer = option
    }

    // 提交答案
    const submitAnswers = () => {
      displayedQuestions.value.forEach(question => {
        question.status = 'answered'
        question.isCorrect = question.selectedAnswer === question.correctAnswer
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

    const totalQuestions = computed(() => {
      return allQuestions.value.length
    })

    // 初始化
    onMounted(() => {
      allQuestions.value = generateStatementToQuestionData()
      generateRandomQuestions()
    })

    return {
      activeTab,
      tabs,
      displayedQuestions,
      showScore,
      allQuestionsAnswered,
      correctCount,
      totalQuestions,
      generateRandomQuestions,
      selectAnswer,
      submitAnswers,
      goBack,
      getQuestionStatusText
    }
  }
}
</script>

<style scoped>
.statement-to-question-learning {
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

/* 核心概念 */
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

.main-concept {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.transform-concept {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.conversion-concept {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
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

/* 疑问词分类 */
.question-words-section {
  margin-bottom: 3rem;
}

.question-words-section h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  font-weight: 600;
  text-align: center;
}

.word-categories {
  display: flex;
  gap: 1.5rem;
  justify-content: space-between;
  flex-wrap: wrap;
}

.category-card {
  flex: 1;
  min-width: 300px;
  background-color: white;
  border-radius: 10px;
  padding: 1.5rem;
  padding-right: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.basic-words {
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
}

.possession-words {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
}

.how-words {
  background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
}

.category-card h4 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
  text-align: left;
  padding: 0.5rem;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.3);
}

.word-list {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.word-item {
  padding: 0.8rem;
  background: rgba(255,255,255,0.8);
  border-radius: 6px;
  font-size: 1rem;
  line-height: 1.5;
  transition: background 0.2s ease;
  border-left: 3px solid rgba(0,0,0,0.1);
}

.word-item:hover {
  background: rgba(255,255,255,0.95);
  border-left-color: #3498db;
}

.word-item strong {
  color: #3498db;
  font-weight: 600;
}

/* 转换规律 */
.rules-section {
  margin-bottom: 3rem;
}

.rules-section h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  font-weight: 600;
  text-align: center;
}

.rule-card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-left: 5px solid #3498db;
}

.rule-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

.rule-card.complete-example {
  border-left-color: #27ae60;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
}

.rule-card h4 {
  color: #3498db;
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 600;
  text-align: left;
}

.complete-example h4 {
  color: #27ae60;
}

.rule-content p {
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  background: #f8f9fa;
  padding: 0.8rem;
  border-radius: 6px;
}

.sub-rule {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid #3498db;
}

.sub-rule:last-child {
  margin-bottom: 0;
}

.sub-rule h5 {
  margin: 0 0 0.8rem 0;
  color: #2c3e50;
  font-size: 1.1rem;
  font-weight: 600;
}

.example {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
}

.example-item {
  margin-bottom: 0.8rem;
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
}

.example-item:last-child {
  margin-bottom: 0;
}

.example-item .label {
  font-weight: bold;
  color: #555;
  min-width: 60px;
  flex-shrink: 0;
}

.example-item .content {
  color: #2c3e50;
  flex: 1;
  line-height: 1.6;
}

.example-item u {
  color: #e74c3c;
  text-decoration: underline;
  font-weight: bold;
}

.example-item strong {
  color: #27ae60;
  font-weight: bold;
}

.example-note {
  margin-top: 0.8rem;
  padding: 0.8rem;
  background: #fff3cd;
  border-radius: 5px;
  color: #856404;
  font-size: 0.95rem;
  border-left: 3px solid #ffc107;
}

/* 转换表格样式 */
.conversion-table {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background-color: #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 1rem;
}

.table-row {
  display: flex;
  background: white;
}

.table-row.header {
  background: #3498db;
  color: white;
  font-weight: bold;
}

.table-cell {
  flex: 1;
  padding: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 0.9rem;
  line-height: 1.4;
  border: 1px solid #e0e0e0;
}

.table-row .table-cell:first-child {
  font-weight: bold;
  flex: 0 0 80px;
  justify-content: center;
}

.table-row .table-cell:nth-child(2) {
  font-weight: bold;
  color: #27ae60;
  flex: 0 0 80px;
  justify-content: center;
}

.table-row .table-cell:last-child {
  flex: 2;
  justify-content: flex-start;
  text-align: left;
  font-family: monospace;
  font-size: 0.85rem;
}

.table-cell strong {
  color: #3498db;
  font-weight: bold;
}

.table-cell u {
  color: #e74c3c;
  text-decoration: underline;
  font-weight: bold;
}

.conversion-note {
  margin-top: 1rem;
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 8px;
  color: #1976d2;
  font-size: 0.9rem;
  line-height: 1.5;
  border-left: 4px solid #2196f3;
}

.conversion-note strong {
  color: #1565c0;
  font-weight: bold;
}

/* 完整示例步骤演示 */
.step-demo {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.demo-step {
  padding: 1rem;
  background: white;
  border-left: 4px solid #3498db;
  display: flex;
  gap: 1rem;
  align-items: center;
  transition: background 0.3s ease;
}

.demo-step:hover {
  background: #f0f8ff;
}

.demo-step.result {
  border-left-color: #27ae60;
  background: #f0fdf4;
  font-weight: bold;
  font-size: 1.1rem;
}

.demo-label {
  font-weight: bold;
  color: #2c3e50;
  min-width: 60px;
  flex-shrink: 0;
}

.demo-content {
  flex: 1;
  color: #555;
  line-height: 1.6;
}

.demo-content u {
  color: #e74c3c;
  font-weight: bold;
}

.demo-content strong {
  color: #27ae60;
  font-weight: bold;
}

.demo-arrow {
  text-align: center;
  color: #3498db;
  font-size: 1.5rem;
  font-weight: bold;
  padding: 0.3rem 0;
}

/* 图例样式 */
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
  font-weight: 600;
}

.preposition-card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.preposition-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

.preposition-card h3 {
  color: #3498db;
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: 600;
  text-align: left;
  padding: 0.5rem;
  border-radius: 8px;
}

.chart-table {
  display: flex;
  flex-direction: column;
  gap: 2px;
  background-color: #f8f9fa;
}

.chart-row {
  display: flex;
  min-height: 50px;
}

.chart-row.header {
  background: #3498db;
  color: white;
  font-weight: bold;
}

.chart-row.header .chart-cell {
  background: #3498db;
  color: white;
  font-weight: 600;
}

.chart-cell {
  flex: 1;
  padding: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e0e0e0;
  background: white;
  text-align: center;
  font-size: 0.95rem;
  line-height: 1.6;
}

.chart-cell.label-cell {
  font-weight: bold;
  background-color: #f8f9fa;
  flex: 0 0 120px;
  min-width: 120px;
}

.chart-cell u {
  color: #e74c3c;
  text-decoration: underline;
  font-weight: bold;
}

.chart-cell strong {
  color: #27ae60;
  font-weight: bold;
}

/* 流程图 */
.flow-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 2rem;
}

.flow-step {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  width: 100%;
  max-width: 600px;
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.flow-step:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

.step-number {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-content h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.2rem;
  font-weight: 600;
}

.step-content p {
  margin: 0 0 0.8rem 0;
  color: #666;
  font-size: 0.95rem;
}

.step-example {
  padding: 0.8rem;
  background: white;
  border-radius: 6px;
  border-left: 3px solid #3498db;
  font-family: monospace;
  font-size: 0.9rem;
}

.step-example u {
  color: #e74c3c;
  font-weight: bold;
}

.step-example strong {
  color: #27ae60;
  font-weight: bold;
}

.flow-arrow {
  font-size: 2rem;
  color: #3498db;
  font-weight: bold;
  padding: 0.5rem 0;
}

/* 练习题样式 */
.quiz-section {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin: 1rem;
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
  margin-bottom: 2rem;
}

.question-card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
}

.question-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
}

.question-card.answered {
  border: 2px solid #e0e0e0;
}


.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.question-number {
  font-weight: bold;
  color: #2c3e50;
  font-size: 1.1rem;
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
  background-color: #27ae60;
  color: white;
}

.question-status.incorrect {
  background-color: #e74c3c;
  color: white;
}

.question-content {
  margin-bottom: 1.5rem;
  text-align: left;
}

.statement {
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  font-size: 1.05rem;
  line-height: 1.6;
  text-align: left;
}

.statement :deep(u) {
  color: #e74c3c;
  text-decoration: underline;
  font-weight: bold;
}

.prompt {
  color: #555;
  font-size: 1rem;
  line-height: 1.6;
  text-align: left;
}

.underlined-part {
  color: #e74c3c;
  font-weight: bold;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 1rem;
  text-align: left;
}

.option {
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: white;
}

.option:hover {
  border-color: #3498db;
  background: #f0f8ff;
  transform: translateX(5px);
}

.option.selected {
  border-color: #3498db;
  background: #e3f2fd;
}

.option.correct-option {
  border-color: #27ae60;
  background: #f0fdf4;
}

.option.wrong-option {
  border-color: #e74c3c;
  background: #fef2f2;
}

.option-label {
  font-weight: bold;
  color: #3498db;
  min-width: 20px;
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: white;
}

.option-label:hover {
  border-color: #3498db;
  background: #f0f8ff;
  transform: translateX(5px);
}

.option-label.selected {
  border-color: #3498db;
  background: #e3f2fd;
}

.option-label.correct {
  border-color: #27ae60;
  background: #f0fdf4;
}

.option-label.incorrect {
  border-color: #e74c3c;
  background: #fef2f2;
}

.option-label input[type="radio"] {
  margin-right: 0.8rem;
}

.option-text {
  flex: 1;
  line-height: 1.5;
}

.check-mark {
  color: #27ae60;
  font-size: 1.1em;
  font-weight: bold;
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

.answer-section {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #3498db;
}

.translation {
  margin-bottom: 0.8rem;
  color: #2c3e50;
  line-height: 1.6;
}

.explanation {
  color: #555;
  line-height: 1.6;
}

.submit-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.submit-btn {
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.6;
}

.score-display {
  font-size: 1.2rem;
  font-weight: bold;
  color: #27ae60;
  padding: 0.8rem 1.5rem;
  background: #f0fdf4;
  border-radius: 8px;
  border: 2px solid #27ae60;
}

@media (max-width: 768px) {
  .statement-to-question-learning {
    padding: 15px;
  }

  .header h1 {
    font-size: 1.8rem;
  }

  .header p {
    font-size: 1rem;
  }

  .back-button {
    margin-left: 0;
  }

  .tab-navigation {
    overflow-x: auto;
    white-space: nowrap;
  }

  .tab-button {
    padding: 10px 16px;
    font-size: 14px;
    flex-shrink: 0;
  }

  .core-concept {
    flex-direction: column;
  }

  .concept-card {
    padding: 1.5rem;
  }

  .word-categories {
    flex-direction: column;
  }

  .category-card {
    padding: 1.2rem;
  }

  .question-words-section h2,
  .rules-section h2,
  .chart-section h2,
  .practice-header h2 {
    font-size: 1.5rem;
  }

  .rule-card {
    padding: 1.2rem;
  }

  .sub-rule {
    padding: 0.8rem;
  }

  .chart-table {
    font-size: 0.8rem;
  }

  .chart-cell {
    padding: 0.6rem;
  }

  .chart-cell.label-cell {
    flex: 0 0 80px;
    min-width: 80px;
  }

  .flow-step {
    flex-direction: column;
    text-align: center;
  }

  .step-content h4 {
    font-size: 1.1rem;
  }

  .practice-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .practice-controls {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }

  .shuffle-btn {
    width: 100%;
  }

  .question-card {
    padding: 1.2rem;
  }

  .statement {
    padding: 0.8rem;
    font-size: 0.95rem;
  }

  .option {
    padding: 0.8rem;
  }

  .submit-btn {
    width: 100%;
    padding: 0.8rem 1.5rem;
  }

  .score-display {
    width: 100%;
    text-align: center;
    font-size: 1rem;
  }

  .demo-step {
    padding: 0.8rem;
    flex-direction: column;
    text-align: left;
  }

  .demo-label {
    min-width: auto;
    margin-bottom: 0.3rem;
  }

  .conversion-table {
    font-size: 0.8rem;
  }

  .table-cell {
    padding: 0.5rem;
    font-size: 0.8rem;
  }

  .table-row .table-cell:first-child,
  .table-row .table-cell:nth-child(2) {
    flex: 0 0 60px;
  }

  .table-row .table-cell:last-child {
    font-size: 0.75rem;
  }

  .conversion-note {
    font-size: 0.85rem;
    padding: 0.8rem;
  }
}

/* 响应式设计 - 侧边栏收起时优化 */
@media (min-width: 769px) {
  .statement-to-question-learning {
    transition: all 0.3s ease;
  }
  
  /* 当侧边栏收起时，主内容区域扩大 */
  .app-container:has(.sidebar.collapsed) .statement-to-question-learning {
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

