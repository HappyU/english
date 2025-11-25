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

<style scoped>
.tree-navigation {
  height: 100%;
  background-color: #f8f9fa;
  border-right: 1px solid #e9ecef;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
}

.tree-header {
  padding: 1.5rem 1rem 1rem;
  border-bottom: 1px solid #e9ecef;
  margin: 0;
  text-align: left;
}

.tree-header h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: #343a40;
}

.search-container {
  padding: 0 1rem 1rem;
  border-bottom: 1px solid #e9ecef;
}

.search-box {
  margin-top: 10px;
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 0.5rem 2.5rem 0.5rem 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.search-input:focus {
  border-color: #80bdff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.search-icon {
  position: absolute;
  right: 0.75rem;
  color: #6c757d;
  pointer-events: none;
  width: 1rem;
  height: 1rem;
}

.tree-content {
  flex: 1;
  padding: 0.5rem 0;
  margin: 0;
  text-align: left;
}

.tree-item {
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
  border-left: 3px solid transparent;
}

.tree-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.tree-item.active {
  background-color: rgba(0, 123, 255, 0.1);
  border-left-color: #007bff;
}

.tree-item-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tree-icon {
  width: 1.25rem;
  height: 1.25rem;
  color: #6c757d;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .tree-navigation {
    width: 100%;
    height: 100%;
    border-right: none;
  }
  
  .tree-header {
    padding: 1rem;
  }
  
  .tree-header h3 {
    font-size: 1.1rem;
  }
  
  .search-input {
    font-size: 0.8rem;
  }
  
  .tree-item {
    padding: 0.6rem 1rem;
  }
  
  .tree-icon {
    width: 1.1rem;
    height: 1.1rem;
  }
}
</style>