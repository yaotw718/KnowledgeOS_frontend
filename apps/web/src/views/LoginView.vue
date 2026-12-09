<template>
  <div>
    <h1 class="page-title">{{ isRegister ? '创建账号' : '登录' }}</h1>
    <p class="page-description">
      {{ isRegister ? '注册后会自动为你创建一个个人空间。' : '登录后即可管理你的知识库。' }}
    </p>

    <el-card class="login-card" shadow="never">
      <el-tabs v-model="mode" class="login-card__tabs">
        <el-tab-pane label="登录" name="login" />
        <el-tab-pane label="注册" name="register" />
      </el-tabs>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="submit">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="name@example.com" />
        </el-form-item>

        <el-form-item v-if="isRegister" label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="怎么称呼你" />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            placeholder="至少 8 位"
            @keyup.enter="submit"
          />
        </el-form-item>

        <el-button type="primary" class="login-card__button" :loading="submitting" @click="submit">
          {{ isRegister ? '注册并登录' : '登录' }}
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { isAxiosError } from 'axios'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

import type { ApiResponse } from '@/api/http'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const formRef = ref<FormInstance>()
const mode = ref<'login' | 'register'>('login')
const submitting = ref(false)

const form = reactive({
  email: '',
  password: '',
  nickname: '',
})

const isRegister = computed(() => mode.value === 'register')

const rules = computed<FormRules>(() => {
  const base: FormRules = {
    email: [
      { required: true, message: '请输入邮箱', trigger: 'blur' },
      { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 8, message: '密码至少 8 位', trigger: 'blur' },
      {
        // 密码不做 trim，只在提交前把「首尾多了空格」这件事明确告诉用户，
        // 否则会被后端笼统地报成凭据错误，根本看不出原因。
        validator: (_rule: unknown, value: string, callback: (error?: Error) => void) => {
          if (value && value !== value.trim()) {
            callback(new Error('密码首尾不能包含空格'))
            return
          }

          callback()
        },
        trigger: 'blur',
      },
    ],
  }

  if (isRegister.value) {
    base.nickname = [{ required: true, message: '请输入昵称', trigger: 'blur' }]
  }

  return base
})

// 切换模式后旧的校验结果不再适用，清掉避免误导。
watch(mode, () => {
  formRef.value?.clearValidate()
})

async function submit() {
  if (!formRef.value) {
    return
  }

  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) {
    return
  }

  submitting.value = true

  try {
    if (isRegister.value) {
      await auth.registerAccount({
        email: form.email,
        password: form.password,
        nickname: form.nickname,
      })
      ElMessage.success('注册成功')
    } else {
      await auth.loginWithPassword({
        email: form.email,
        password: form.password,
      })
      ElMessage.success('登录成功')
    }

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect)
  } catch (error) {
    ElMessage.error(resolveErrorMessage(error))
  } finally {
    submitting.value = false
  }
}

function resolveErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    const payload = error.response?.data as ApiResponse<unknown> | undefined

    if (payload?.code === 40900) {
      return '该邮箱已注册，请直接登录'
    }

    if (payload?.code === 40102) {
      return '邮箱或密码不正确'
    }

    if (payload?.code === 40010) {
      return '密码首尾不能包含空格，请检查'
    }

    if (payload?.code === 40011) {
      return '密码过长，最多 72 字节'
    }

    if (payload?.message) {
      return payload.message
    }
  }

  return '无法连接后端，请确认服务已启动'
}
</script>

<style scoped>
.login-card {
  max-width: 420px;
  border-radius: 12px;
}

.login-card__tabs {
  margin-bottom: 8px;
}

.login-card__button {
  width: 100%;
}
</style>
