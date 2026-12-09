import type { ApiResponse } from './http'
import { http } from './http'

export interface UserProfile {
  id: number
  email: string
  nickname: string
  created_at: string
}

export interface AuthPayload {
  user: UserProfile
  token: string
  expires_at: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  nickname: string
}

export async function loginRequest(payload: LoginPayload) {
  const response = await http.post<ApiResponse<AuthPayload>>('/auth/login', payload)
  return response.data.data
}

export async function registerRequest(payload: RegisterPayload) {
  const response = await http.post<ApiResponse<AuthPayload>>('/auth/register', payload)
  return response.data.data
}

export async function fetchCurrentUser() {
  const response = await http.get<ApiResponse<UserProfile>>('/users/me')
  return response.data.data
}
