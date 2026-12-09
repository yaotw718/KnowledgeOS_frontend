import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // 默认只绑 IPv6 的 ::1，导致解析 localhost 到 127.0.0.1 的客户端连不上并白屏。
    // '::' 在 Windows 上是双栈监听，IPv4 与 IPv6 都能访问。
    host: '::',
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
