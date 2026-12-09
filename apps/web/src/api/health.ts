import type { ApiResponse } from './http'
import { http } from './http'

export interface HealthData {
  service: string
  status: string
  version: string
  database: string
}

export async function checkHealth() {
  const response = await http.get<ApiResponse<HealthData>>('/health')
  return response.data
}
