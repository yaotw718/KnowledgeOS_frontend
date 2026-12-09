import axios, { isAxiosError } from 'axios'

export const TOKEN_STORAGE_KEY = 'knowledgeos_token'

export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export const http = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    // 401 表示凭证失效，清掉本地 token 避免每个请求都带一个坏 token。
    // 登录页本身也会返回 401（密码错误），此时不跳转，否则表单状态会被冲掉。
    if (isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY)

      if (window.location.pathname !== '/login') {
        window.location.assign('/login')
      }
    }

    return Promise.reject(error)
  },
)
