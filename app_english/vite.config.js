import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  // 关键配置：设置公共基础路径
  // 这个值会作为静态资源 URL 的前缀
  base: '/english/', 

  server: {
    port: 3000,
    
  }
})