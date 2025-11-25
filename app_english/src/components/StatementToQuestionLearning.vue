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

<style src="@/assets/css/common.css"></style>
<style src="@/assets/css/pages/StatementToQuestionLearning.css"></style>

