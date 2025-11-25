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

<style src="@/assets/css/common.css"></style>
<style scoped src="@/assets/css/pages/HomePage.css"></style>