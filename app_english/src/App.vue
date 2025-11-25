<template>
  <div id="app">
    <div class="app-container">
      <!-- 左侧导航栏 - PC/iPad端显示 -->
      <div class="sidebar" :class="{ 
        'mobile-open': mobileMenuOpen, 
        'collapsed': sidebarCollapsed 
      }" v-show="showSidebar">
        <TreeNavigation />
        
        <!-- PC端折叠按钮 -->
        <button 
          v-if="!isMobile" 
          class="sidebar-toggle" 
          @click="toggleSidebar"
          :title="sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'"
        >
          <svg 
            class="toggle-icon" 
            :class="{ 'collapsed': sidebarCollapsed }"
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>
      
      <!-- 移动端菜单按钮 -->
      <button 
        v-if="isMobile" 
        class="mobile-menu-btn" 
        @click="toggleMobileMenu"
        :class="{ active: mobileMenuOpen }"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <!-- 移动端遮罩层 -->
      <div 
        v-if="isMobile && mobileMenuOpen" 
        class="mobile-overlay" 
        @click="closeMobileMenu"
      ></div>
      
      <!-- 主内容区域 -->
      <main class="main-content" :class="{ 
        'full-width': !showSidebar || sidebarCollapsed 
      }">
        <!-- PC端展开按钮（当侧边栏收起时显示） -->
        <button 
          v-if="!isMobile && sidebarCollapsed" 
          class="expand-sidebar-btn"
          @click="toggleSidebar"
          title="展开侧边栏"
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
        
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted, provide } from 'vue'
import TreeNavigation from './components/TreeNavigation.vue'

export default {
  name: 'App',
  components: {
    TreeNavigation
  },
  setup() {
    const windowWidth = ref(window.innerWidth)
    const mobileMenuOpen = ref(false)
    const sidebarCollapsed = ref(false)
    
    // 判断是否为移动设备
    const isMobile = computed(() => windowWidth.value <= 768)
    
    // 判断是否显示侧边栏
    const showSidebar = computed(() => {
      // PC/iPad端始终显示
      if (!isMobile.value) return true
      // 移动端根据菜单状态显示
      return mobileMenuOpen.value
    })
    
    // 切换侧边栏折叠状态（PC端）
    const toggleSidebar = () => {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }
    
    // 切换移动端菜单
    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value
    }
    
    // 关闭移动端菜单
    const closeMobileMenu = () => {
      mobileMenuOpen.value = false
    }
    
    // 监听窗口大小变化
    const handleResize = () => {
      windowWidth.value = window.innerWidth
      // 如果从移动端切换到PC/iPad端，关闭移动端菜单
      if (!isMobile.value && mobileMenuOpen.value) {
        closeMobileMenu()
      }
      // 如果切换到移动端，确保侧边栏不折叠
      if (isMobile.value) {
        sidebarCollapsed.value = false
      }
      
      // iOS Safari 视口高度修复
      fixViewportHeight()
    }
    
    // iOS Safari 视口高度修复函数
    const fixViewportHeight = () => {
      // 设置自定义CSS变量来获取正确的视口高度
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
      
      // 为iOS Safari添加额外的修复
      if (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) {
        // 强制重新计算布局
        document.body.style.height = '100%'
        document.documentElement.style.height = '100%'
        
        // 延迟修复以确保DOM已完全加载
        setTimeout(() => {
          const app = document.getElementById('app')
          if (app) {
            app.style.height = '100%'
            app.style.minHeight = '100%'
          }
        }, 100)
      }
    }
    
    onMounted(() => {
      window.addEventListener('resize', handleResize)
      // 初始加载时修复视口高度
      fixViewportHeight()
      
      // 监听页面可见性变化（iOS Safari切换标签页时）
      document.addEventListener('visibilitychange', fixViewportHeight)
      
      // 监听页面加载完成
      window.addEventListener('load', fixViewportHeight)
    })
    
    onUnmounted(() => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', fixViewportHeight)
      window.removeEventListener('load', fixViewportHeight)
    })
    
    // 提供侧边栏控制方法给子组件
  const expandSidebar = () => {
    if (isMobile.value) {
      // 移动端：展开移动菜单
      mobileMenuOpen.value = true
    } else {
      // PC端：确保侧边栏不折叠
      sidebarCollapsed.value = false
    }
  }

  // 提供侧边栏控制方法
  provide('sidebarControl', {
    expandSidebar
  })

  return {
      isMobile,
      showSidebar,
      mobileMenuOpen,
      sidebarCollapsed,
      toggleSidebar,
      toggleMobileMenu,
      closeMobileMenu,
      expandSidebar
    }
  }
}
</script>

<style>
/* iOS Safari 视口高度修复 */
:root {
  --vh: 1vh;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  width: 100%;
  min-height: 100%;
  min-width: 100%;
  overflow-x: hidden;
  /* iOS Safari 视口高度修复 */
  -webkit-overflow-scrolling: touch;
  /* 防止iOS Safari弹性滚动 */
  overscroll-behavior: none;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  height: 100%;
  width: 100%;
  min-height: 100%;
  min-width: 100%;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
  /* iOS Safari 滚动优化 */
  -webkit-overflow-scrolling: touch;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

.app-container {
  display: flex;
  height: 100%;
  width: 100%;
  min-height: 100%;
  min-width: 100%;
  position: relative;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

.sidebar {
  width: 280px;
  flex-shrink: 0;
  background-color: #f8f9fa;
  border-right: 1px solid #e9ecef;
  height: 100%;
  position: sticky;
  top: 0;
  overflow-y: auto;
  z-index: 100;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease, transform 0.3s ease;
  position: relative;
  /* iOS Safari 滚动优化 */
  -webkit-overflow-scrolling: touch;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

.sidebar.collapsed {
  width: 0;
  overflow: hidden;
}

/* PC端折叠按钮 */
.sidebar-toggle {
  position: absolute;
  top: 50%;
  right: -12px;
  transform: translateY(-50%);
  width: 24px;
  height: 48px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-left: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 101;
  transition: all 0.3s ease;
}

.sidebar-toggle:hover {
  background-color: #e9ecef;
}

.toggle-icon {
  width: 16px;
  height: 16px;
  color: #6c757d;
  transition: transform 0.3s ease;
}

.toggle-icon.collapsed {
  transform: rotate(180deg);
}

/* PC端展开按钮 */
.expand-sidebar-btn {
  position: fixed;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 24px;
  height: 48px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-left: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 101;
  transition: all 0.3s ease;
}

.expand-sidebar-btn:hover {
  background-color: #e9ecef;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  height: 100%;
  width: calc(100% - 280px);
  min-height: 100%;
  min-width: calc(100% - 280px);
  transition: width 0.3s ease, min-width 0.3s ease;
  /* iOS Safari 滚动优化 */
  -webkit-overflow-scrolling: touch;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

.main-content.full-width {
  width: 100%;
  min-width: 100%;
  padding: 1rem;
  padding-left: 2rem; /* 为展开按钮留出空间 */
  padding-right: 2rem;
  overflow-x: hidden;
  /* iOS Safari 滚动优化 */
  -webkit-overflow-scrolling: touch;
  /* 使用自定义视口高度 */
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  position: fixed;
  top: 1rem;
  left: 1rem;
  width: 30px;
  height: 30px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  z-index: 1001;
  padding: 5px;
}

.mobile-menu-btn span {
  display: block;
  width: 20px;
  height: 2px;
  background-color: #333;
  transition: all 0.3s ease;
}

.mobile-menu-btn.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-menu-btn.active span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}

/* 移动端遮罩层 */
.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 280px;
    z-index: 1000;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    /* iOS Safari 滚动优化 */
    -webkit-overflow-scrolling: touch;
    /* 使用自定义视口高度 */
    height: 100vh;
    height: calc(var(--vh, 1vh) * 100);
  }
  
  .sidebar.mobile-open {
    transform: translateX(0);
  }
  
  .main-content {
    padding: 1rem;
    padding-top: 3rem; /* 为移动端菜单按钮留出空间 */
    padding-right: 1rem;
    width: 100%;
    overflow-x: hidden;
    /* iOS Safari 滚动优化 */
    -webkit-overflow-scrolling: touch;
    /* 确保移动端可以滚动到底部 */
    height: 100%;
    min-height: 100%;
    /* 使用自定义视口高度 */
    height: 100vh;
    height: calc(var(--vh, 1vh) * 100);
  }
  
  /* 移动端隐藏PC端按钮 */
  .sidebar-toggle,
  .expand-sidebar-btn {
    display: none;
  }
}

@media (max-width: 480px) {
  .main-content {
    padding: 0.5rem;
    padding-top: 3rem;
    padding-right: 0.5rem;
    overflow-x: hidden;
    /* iOS Safari 滚动优化 */
    -webkit-overflow-scrolling: touch;
    height: 100%;
    min-height: 100%;
    /* 使用自定义视口高度 */
    height: 100vh;
    height: calc(var(--vh, 1vh) * 100);
  }
}
</style>