import { ref, type Ref } from 'vue'
import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { isMockEnabled } from '@utils/mock'
import { mockRequest } from '@utils/mockAdapter'

// 创建 axios 实例
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // 未授权，清除 token 并跳转到登录页
      localStorage.removeItem('token')
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)


export interface UseRequestOptions<T = any> {
  immediate?: boolean
  onSuccess?: (data: T) => void
  onError?: (error: any) => void
  responseType?: 'json' | 'blob'
}

export interface UseRequestReturn<T = any> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<any>
  execute: (...args: any[]) => Promise<T>
  reset: () => void
}

/**
 * 构建请求配置（用于 mock）
 */
function buildMockConfig(
  method: string,
  url: string,
  params?: any,
  data?: any,
  responseType?: string
): AxiosRequestConfig {
  const token = localStorage.getItem('token')
  return {
    method,
    url: `/api${url}`,
    params,
    data: data ? JSON.stringify(data) : undefined,
    responseType: responseType as any,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  }
}

/**
 * 通用请求 hook
 */
export function useRequest<T = any>(
  requestFn: (...args: any[]) => Promise<AxiosResponse<T>>,
  options: UseRequestOptions<T> = {},
  mockConfigBuilder?: (...args: any[]) => AxiosRequestConfig
): UseRequestReturn<T> {
  const { immediate = false, onSuccess, onError } = options

  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<any>(null)

  const execute = async (...args: any[]): Promise<T> => {
    loading.value = true
    error.value = null
    try {
      let response: AxiosResponse<T>
      
      // 如果启用了 mock，直接使用 mock adapter
      if (isMockEnabled() && mockConfigBuilder) {
        const config = mockConfigBuilder(...args)
        response = await mockRequest(config)
      } else if (isMockEnabled()) {
        // 尝试发送请求，如果失败则使用 mock
        try {
          response = await requestFn(...args)
        } catch (e: any) {
          if (e.config) {
            response = await mockRequest(e.config)
          } else {
            throw e
          }
        }
      } else {
        response = await requestFn(...args)
      }
      
      const result = response!.data
      data.value = result
      onSuccess?.(result)
      return result
    } catch (err: any) {
      error.value = err
      onError?.(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    data.value = null
    loading.value = false
    error.value = null
  }

  if (immediate) {
    execute()
  }

  return {
    data,
    loading,
    error,
    execute,
    reset,
  }
}

/**
 * GET 请求 hook
 */
export function useGet<T = any>(
  url: string,
  config?: AxiosRequestConfig & { responseType?: 'json' | 'blob' },
  options?: UseRequestOptions<T>
) {
  const mockConfigBuilder = (paramsOrId?: any, params?: any) => {
    let finalUrl = url
    let finalParams = params
    
    if (typeof paramsOrId === 'string' && url.includes(':id')) {
      finalUrl = url.replace(':id', paramsOrId)
      finalParams = params
    } else {
      finalParams = paramsOrId
    }
    
    return buildMockConfig('get', finalUrl, finalParams, undefined, config?.responseType)
  }

  return useRequest<T>(
    (paramsOrId?: any, params?: any) => {
      let finalUrl = url
      let finalParams = params
      
      // 如果第一个参数是字符串且 URL 包含 :id，则认为是 ID
      if (typeof paramsOrId === 'string' && url.includes(':id')) {
        finalUrl = url.replace(':id', paramsOrId)
        finalParams = params
      } else {
        finalParams = paramsOrId
      }
      
      return apiClient.get<T>(finalUrl, { ...config, params: finalParams })
    },
    options,
    mockConfigBuilder
  )
}

/**
 * POST 请求 hook
 */
export function usePost<T = any>(
  url: string,
  config?: AxiosRequestConfig,
  options?: UseRequestOptions<T>
) {
  const mockConfigBuilder = (data?: any) => {
    return buildMockConfig('post', url, undefined, data)
  }

  return useRequest<T>(
    (data?: any) => apiClient.post<T>(url, data, config),
    options,
    mockConfigBuilder
  )
}

/**
 * PUT 请求 hook
 */
export function usePut<T = any>(
  url: string,
  config?: AxiosRequestConfig,
  options?: UseRequestOptions<T>
) {
  const mockConfigBuilder = (id: string, data?: any) => {
    const finalUrl = url.replace(':id', id)
    return buildMockConfig('put', finalUrl, undefined, data)
  }

  return useRequest<T>(
    (id: string, data?: any) => {
      const finalUrl = url.replace(':id', id)
      return apiClient.put<T>(finalUrl, data, config)
    },
    options,
    mockConfigBuilder
  )
}

/**
 * DELETE 请求 hook
 */
export function useDelete<T = any>(
  url: string,
  config?: AxiosRequestConfig,
  options?: UseRequestOptions<T>
) {
  const mockConfigBuilder = (id: string) => {
    const finalUrl = url.replace(':id', id)
    return buildMockConfig('delete', finalUrl)
  }

  return useRequest<T>(
    (id: string) => {
      const finalUrl = url.replace(':id', id)
      return apiClient.delete<T>(finalUrl, config)
    },
    options,
    mockConfigBuilder
  )
}

export { apiClient }
