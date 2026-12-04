<template>
  <div>
    <h1 class="page-title">登录</h1>
    <p class="page-description">当前为界面骨架，后端认证接口完成后接入真实登录流程。</p>

    <el-card class="login-card" shadow="never">
      <el-form :model="form" label-position="top">
        <el-form-item label="邮箱">
          <el-input v-model="form.email" placeholder="name@example.com" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password />
        </el-form-item>
        <el-button type="primary" class="login-card__button" @click="submit">
          登录
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  email: '',
  password: '',
})

function submit() {
  ElMessage.info('认证接口尚未接入')
}
</script>

<style scoped>
.login-card {
  max-width: 420px;
  border-radius: 12px;
}

.login-card__button {
  width: 100%;
}
</style>
