<template>
  <div>
    <h1 class="page-title">知识笔记</h1>
    <p class="page-description">当前为本地界面原型，后端笔记接口完成后替换为真实数据。</p>

    <el-row :gutter="16">
      <el-col :xs="24" :md="10">
        <el-card shadow="never">
          <template #header>新建笔记</template>
          <el-form label-position="top">
            <el-form-item label="标题">
              <el-input v-model="draft.title" placeholder="输入笔记标题" />
            </el-form-item>
            <el-form-item label="内容">
              <el-input
                v-model="draft.content"
                type="textarea"
                :rows="8"
                placeholder="支持后续扩展 Markdown 编辑"
              />
            </el-form-item>
            <el-button type="primary" @click="addNote">保存到本地原型</el-button>
          </el-form>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="14">
        <el-card shadow="never">
          <template #header>笔记列表</template>
          <el-empty v-if="notes.length === 0" description="暂无笔记" />
          <el-space v-else direction="vertical" fill class="note-list">
            <el-card v-for="note in notes" :key="note.id" shadow="never">
              <template #header>
                <div class="note-list__header">
                  <strong>{{ note.title }}</strong>
                  <el-button text type="danger" @click="removeNote(note.id)">删除</el-button>
                </div>
              </template>
              <p class="note-list__content">{{ note.content }}</p>
            </el-card>
          </el-space>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

interface Note {
  id: number
  title: string
  content: string
}

const notes = ref<Note[]>([])
const draft = reactive({
  title: '',
  content: '',
})

function addNote() {
  if (!draft.title.trim()) {
    ElMessage.warning('请输入标题')
    return
  }

  notes.value.unshift({
    id: Date.now(),
    title: draft.title.trim(),
    content: draft.content.trim(),
  })

  draft.title = ''
  draft.content = ''
}

function removeNote(id: number) {
  notes.value = notes.value.filter((note) => note.id !== id)
}
</script>

<style scoped>
.note-list {
  width: 100%;
}

.note-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.note-list__content {
  margin: 0;
  color: #4b5563;
  white-space: pre-wrap;
}
</style>
