export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface HealthData {
  service: string
  status: string
  version: string
}
