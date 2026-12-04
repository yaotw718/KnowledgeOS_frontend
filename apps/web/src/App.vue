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
        <el-menu-item index="/login">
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
      </el-header>
      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { Document, HomeFilled, User } from '@element-plus/icons-vue'
</script>
