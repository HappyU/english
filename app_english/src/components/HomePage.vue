<template>
  <div class="home-page">
    <header class="header">
      <h1>英语学习</h1>
      <p>选择左侧菜单中的知识点开始学习</p>
    </header>

    <main class="home-main-content">
      <div class="welcome-card">
        <div class="card-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
        </div>
        <h2>欢迎来到英语学习平台</h2>
        <p>本平台提供了丰富的英语学习资源，包括介词用法、时态语法、冠词使用等多个知识点。请从左侧菜单选择您想要学习的内容。</p>
        <div class="features">
          <div class="feature-item">
            <h3>系统化学习</h3>
            <p>按照知识点分类，系统学习英语语法</p>
          </div>
          <div class="feature-item">
            <h3>实践练习</h3>
            <p>通过练习巩固所学知识</p>
          </div>
          <div class="feature-item">
            <h3>随时学习</h3>
            <p>支持多设备，随时随地学习</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'HomePage'
}
</script>

<style scoped>
.home-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 1.5rem 0;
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

.home-main-content {
  width: 100%;
  display: flex;
  justify-content: center;
}

.welcome-card {
  background-color: white;
  width: 80%;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.card-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #f0f7ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: #3498db;
}

.card-icon svg {
  width: 40px;
  height: 40px;
}

.welcome-card h2 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.welcome-card > p {
  color: #7f8c8d;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  /* max-width: 600px; */
  margin-left: auto;
  margin-right: auto;
}

.features {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 2rem;
}

.feature-item {
  flex: 1;
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  transition: transform 0.3s ease;
}

.feature-item:hover {
  transform: translateY(-5px);
}

.feature-item h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.feature-item p {
  color: #7f8c8d;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-page {
    padding: 1rem;
  }
  
  .header h1 {
    font-size: 2rem;
  }
  
  .header p {
    font-size: 1rem;
  }
  
  .welcome-card {
    padding: 1.5rem;
  }
  
  .features {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>