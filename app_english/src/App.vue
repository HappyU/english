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

<style src="@/assets/css/common.css"></style>
<style src="@/assets/css/pages/App.css"></style>