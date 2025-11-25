<template>
  <div class="tree-navigation">
    <div class="tree-header">
      <h3>老爸学英语</h3>
      <div class="search-box">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="搜索知识点..." 
          class="search-input"
        />
        <div class="search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
      </div>
    </div>
    <div class="tree-content">
      <div 
        v-for="item in filteredKnowledgeItems" 
        :key="item.id" 
        class="tree-item"
        :class="{ active: isCurrentItem(item.path) }"
        @click="navigateToItem(item)"
      >
        <div class="tree-item-title">
          <component :is="getIconComponent(item.icon)" class="tree-icon" />
          <span>{{ item.title }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { knowledgeItems } from '../data'

// 图标组件
const BookIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  `
}

const GrammarIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  `
}

const TestIcon = {
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
    </svg>
  `
}

export default {
  name: 'TreeNavigation',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const searchQuery = ref('')
    
    // 获取图标组件
    const getIconComponent = (iconName) => {
      const icons = {
        BookIcon,
        GrammarIcon,
        TestIcon
      }
      return icons[iconName] || BookIcon
    }
    
    // 判断是否是当前项目
    const isCurrentItem = (path) => {
      return route.path === path || route.path.startsWith(path + '/')
    }
    
    // 导航到项目
    const navigateToItem = (item) => {
      router.push(item.path)
    }
    
    // 过滤知识点
    const filteredKnowledgeItems = computed(() => {
      if (!searchQuery.value.trim()) {
        return knowledgeItems
      }
      
      const query = searchQuery.value.toLowerCase()
      return knowledgeItems.filter(item => {
        // 搜索标题和描述
        const titleMatch = item.title.toLowerCase().includes(query)
        const descMatch = item.description.toLowerCase().includes(query)
        
        return titleMatch || descMatch
      })
    })
    
    return {
      knowledgeItems,
      searchQuery,
      filteredKnowledgeItems,
      getIconComponent,
      isCurrentItem,
      navigateToItem
    }
  }
}
</script>

<style src="@/assets/css/common.css"></style>
<style scoped src="@/assets/css/pages/TreeNavigation.css"></style>