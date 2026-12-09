<template>
  <el-container class="app-shell">
    <el-aside class="app-sidebar" width="232px">
      <div class="app-brand">
        <div class="app-brand__logo">K</div>
        <div>
          <div class="app-brand__name">KnowledgeOS</div>
          <div class="app-brand__desc">AI 知识库</div>
        </div>
      </div>

      <el-menu class="app-menu" :default-active="$route.path" router>
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/notes">
          <el-icon><Document /></el-icon>
          <span>知识笔记</span>
        </el-menu-item>
        <el-menu-item v-if="!auth.isAuthenticated" index="/login">
          <el-icon><User /></el-icon>
          <span>登录</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="app-header" height="64px">
        <div>
          <div class="app-header__title">AI 知识库与自动化内容处理平台</div>
          <div class="app-header__subtitle">收集、整理、搜索和提问你的知识资产</div>
        </div>

        <div v-if="auth.user" class="app-header__account">
          <span>{{ auth.user.nickname }}</span>
          <el-button link type="primary" @click="logout">退出</el-button>
        </div>
      </el-header>

      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Document, HomeFilled, User } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

function logout() {
  auth.clear()
  router.push({ name: 'login' })
}

// 刷新页面后 store 里的 user 是空的，用本地 token 回填；token 失效则清掉。
onMounted(() => {
  if (auth.isAuthenticated && !auth.user) {
    auth.loadCurrentUser().catch(() => auth.clear())
  }
})
</script>
