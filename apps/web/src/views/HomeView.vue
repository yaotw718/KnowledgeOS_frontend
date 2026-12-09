<template>
  <div>
    <h1 class="page-title">欢迎使用 KnowledgeOS</h1>
    <p class="page-description">
      从一篇笔记开始，逐步扩展到文档解析、语义搜索、RAG 问答和团队知识库。
    </p>

    <div class="page-grid">
      <el-card class="page-card" shadow="never">
        <template #header>后端连通性</template>
        <el-space direction="vertical" alignment="flex-start">
          <el-tag :type="healthTagType">{{ healthText }}</el-tag>
          <span v-if="healthDetail">{{ healthDetail }}</span>
          <el-button :loading="checking" @click="loadHealth">重新检查</el-button>
        </el-space>
      </el-card>

      <el-card class="page-card" shadow="never">
        <template #header>第一阶段目标</template>
        <el-space direction="vertical" alignment="flex-start">
          <el-check-tag checked>用户注册与登录</el-check-tag>
          <el-check-tag checked>笔记 CRUD</el-check-tag>
          <el-check-tag checked>文件夹与标签</el-check-tag>
          <el-check-tag checked>AI 摘要</el-check-tag>
        </el-space>
      </el-card>

      <el-card class="page-card" shadow="never">
        <template #header>后端能力路线</template>
        <el-timeline>
          <el-timeline-item timestamp="MVP">Gin + GORM + MySQL</el-timeline-item>
          <el-timeline-item timestamp="阶段 2">认证、权限、事务</el-timeline-item>
          <el-timeline-item timestamp="阶段 3">异步任务与文件解析</el-timeline-item>
          <el-timeline-item timestamp="阶段 4">向量检索与 RAG</el-timeline-item>
        </el-timeline>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { isAxiosError } from 'axios'

import { checkHealth } from '@/api/health'

const checking = ref(false)
const healthy = ref(false)
const degraded = ref(false)
const healthDetail = ref('')

const healthText = computed(() => {
  if (healthy.value) {
    return '后端连接正常'
  }

  if (degraded.value) {
    return '后端在线，数据库不可用'
  }

  return '后端未连接'
})

const healthTagType = computed(() => {
  if (healthy.value) {
    return 'success'
  }

  if (degraded.value) {
    return 'warning'
  }

  return 'info'
})

async function loadHealth() {
  checking.value = true

  try {
    const result = await checkHealth()
    healthy.value = result.data.status === 'ok'
    degraded.value = false
    healthDetail.value = `${result.data.service} ${result.data.version} · 数据库 ${result.data.database}`
  } catch (error) {
    healthy.value = false
    // 503 说明后端进程活着，只是依赖挂了 —— 和“连不上后端”是两种故障。
    degraded.value = isAxiosError(error) && error.response?.status === 503
    healthDetail.value = degraded.value
      ? '请求已到达后端，但数据库不可用，请检查 MySQL 是否启动'
      : '请确认后端已在 http://localhost:8080 启动'
  } finally {
    checking.value = false
  }
}

onMounted(loadHealth)
</script>
