import type { ApiResponse } from '~/types'

export function useApi() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBaseUrl

  async function get<T>(path: string): Promise<ApiResponse<T>> {
    try {
      return await $fetch<ApiResponse<T>>(`${baseUrl}${path}`)
    } catch {
      return {
        success: false,
        data: null as unknown as T,
        error: 'API sunucusuna (port 3001) ulaşılamadı.'
      }
    }
  }

  return { baseUrl, get }
}
