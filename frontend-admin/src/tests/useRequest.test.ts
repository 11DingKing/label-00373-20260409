import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const {
  mockGet,
  mockPost,
  mockPut,
  mockDelete,
  mockIsMockEnabled,
  mockMockRequest,
  requestFulfilledRef,
  responseRejectedRef,
} = vi.hoisted(() => {
  const mockGet = vi.fn()
  const mockPost = vi.fn()
  const mockPut = vi.fn()
  const mockDelete = vi.fn()
  const mockIsMockEnabled = vi.fn()
  const mockMockRequest = vi.fn()
  const requestFulfilledRef = { current: undefined as any }
  const responseRejectedRef = { current: undefined as any }

  return {
    mockGet,
    mockPost,
    mockPut,
    mockDelete,
    mockIsMockEnabled,
    mockMockRequest,
    requestFulfilledRef,
    responseRejectedRef,
  }
})

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      get: mockGet,
      post: mockPost,
      put: mockPut,
      delete: mockDelete,
      interceptors: {
        request: {
          use: vi.fn((fulfilled, rejected) => {
            requestFulfilledRef.current = fulfilled
          }),
        },
        response: {
          use: vi.fn((fulfilled, rejected) => {
            responseRejectedRef.current = rejected
          }),
        },
      },
    })),
  },
}))

vi.mock('@utils/mock', () => ({
  isMockEnabled: mockIsMockEnabled,
  setMockConfig: vi.fn(),
  getMockDelay: vi.fn(),
  getMockData: vi.fn(),
  setMockData: vi.fn(),
  clearMockData: vi.fn(),
  mockDelayPromise: vi.fn((data) => Promise.resolve(data)),
  initMockData: vi.fn(),
}))

vi.mock('@utils/mockAdapter', () => ({
  mockRequest: mockMockRequest,
}))

import { useGet, usePost, usePut, useDelete } from '@hooks/useRequest'

describe('useRequest Hooks', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
    mockIsMockEnabled.mockReturnValue(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('useGet', () => {
    it('useGet 正常拿到数据后 data 和 loading 状态正确', async () => {
      const testData = { id: 1, name: 'Test' }
      mockGet.mockResolvedValue({ data: testData, status: 200 })

      const { data, loading, execute } = useGet<typeof testData>('/test')

      expect(loading.value).toBe(false)
      expect(data.value).toBeNull()

      const executePromise = execute()
      expect(loading.value).toBe(true)

      const result = await executePromise
      expect(loading.value).toBe(false)
      expect(data.value).toEqual(testData)
      expect(result).toEqual(testData)
      expect(mockGet).toHaveBeenCalledWith('/test', { params: undefined })
    })

    it('useGet 支持 URL 参数替换', async () => {
      const testData = { id: '123', name: 'Test' }
      mockGet.mockResolvedValue({ data: testData, status: 200 })

      const { execute } = useGet<typeof testData>('/items/:id')
      await execute('123')

      expect(mockGet).toHaveBeenCalledWith('/items/123', { params: undefined })
    })

    it('useGet 支持查询参数', async () => {
      const testData = { list: [], total: 0 }
      mockGet.mockResolvedValue({ data: testData, status: 200 })

      const { execute } = useGet<typeof testData>('/items')
      await execute({ page: 1, pageSize: 10 })

      expect(mockGet).toHaveBeenCalledWith('/items', { params: { page: 1, pageSize: 10 } })
    })
  })

  describe('usePost', () => {
    it('usePost 请求失败时 onError 被触发、error 有值', async () => {
      const testError = new Error('Request failed')
      mockPost.mockRejectedValue(testError)

      const onError = vi.fn()
      const { data, loading, error, execute } = usePost('/test', undefined, { onError })

      expect(loading.value).toBe(false)
      expect(error.value).toBeNull()

      await expect(execute({ name: 'test' })).rejects.toThrow('Request failed')

      expect(loading.value).toBe(false)
      expect(error.value).toBe(testError)
      expect(data.value).toBeNull()
      expect(onError).toHaveBeenCalledWith(testError)
    })

    it('usePost 成功时 onSuccess 被触发', async () => {
      const testData = { id: 1, name: 'Test' }
      mockPost.mockResolvedValue({ data: testData, status: 200 })

      const onSuccess = vi.fn()
      const { execute } = usePost<typeof testData>('/test', undefined, { onSuccess })

      const result = await execute({ name: 'test' })

      expect(result).toEqual(testData)
      expect(onSuccess).toHaveBeenCalledWith(testData)
      expect(mockPost).toHaveBeenCalledWith('/test', { name: 'test' }, undefined)
    })
  })

  describe('usePut', () => {
    it('usePut 成功后 data 有值、loading 恢复', async () => {
      const testData = { id: '123', name: 'Updated' }
      mockPut.mockResolvedValue({ data: testData, status: 200 })

      const { data, loading, execute } = usePut<typeof testData>('/items/:id')

      expect(loading.value).toBe(false)

      const executePromise = execute('123', { name: 'Updated' })
      expect(loading.value).toBe(true)

      const result = await executePromise
      expect(loading.value).toBe(false)
      expect(data.value).toEqual(testData)
      expect(result).toEqual(testData)
      expect(mockPut).toHaveBeenCalledWith('/items/123', { name: 'Updated' }, undefined)
    })
  })

  describe('useDelete', () => {
    it('useDelete 成功后 data 有值、loading 恢复', async () => {
      const testData = { success: true }
      mockDelete.mockResolvedValue({ data: testData, status: 200 })

      const { data, loading, execute } = useDelete<typeof testData>('/items/:id')

      expect(loading.value).toBe(false)
      expect(data.value).toBeNull()

      const executePromise = execute('123')
      expect(loading.value).toBe(true)

      const result = await executePromise
      expect(loading.value).toBe(false)
      expect(data.value).toEqual(testData)
      expect(result).toEqual(testData)
      expect(mockDelete).toHaveBeenCalledWith('/items/123', undefined)
    })
  })

  describe('Mock 模式', () => {
    it('开了 mock 模式且传了 mockConfigBuilder 时，useGet 走的是 mockRequest 而不是真实请求', async () => {
      mockIsMockEnabled.mockReturnValue(true)
      const testData = { id: 1, name: 'Mocked' }
      mockMockRequest.mockResolvedValue({ data: testData, status: 200 } as any)

      const { execute } = useGet<typeof testData>('/test')
      const result = await execute()

      expect(result).toEqual(testData)
      expect(mockMockRequest).toHaveBeenCalled()
      expect(mockGet).not.toHaveBeenCalled()
    })

    it('mock 模式下 mockConfigBuilder 正确构建配置', async () => {
      mockIsMockEnabled.mockReturnValue(true)
      const testData = { id: '123', name: 'Mocked' }
      mockMockRequest.mockResolvedValue({ data: testData, status: 200 } as any)

      const { execute } = useGet<typeof testData>('/items/:id')
      await execute('123', { foo: 'bar' })

      expect(mockMockRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          method: 'get',
          url: '/api/items/123',
          params: { foo: 'bar' },
        })
      )
    })
  })

  describe('useRequest 基础功能', () => {
    it('reset 函数能重置所有状态', async () => {
      const testData = { id: 1, name: 'Test' }
      mockGet.mockResolvedValue({ data: testData, status: 200 })

      const { data, loading, error, execute, reset } = useGet<typeof testData>('/test')

      await execute()
      expect(data.value).toEqual(testData)
      expect(loading.value).toBe(false)
      expect(error.value).toBeNull()

      reset()
      expect(data.value).toBeNull()
      expect(loading.value).toBe(false)
      expect(error.value).toBeNull()
    })

    it('immediate: true 时立即执行请求', async () => {
      const testData = { id: 1, name: 'Test' }
      mockGet.mockResolvedValue({ data: testData, status: 200 })

      const { data } = useGet<typeof testData>('/test', undefined, { immediate: true })

      await vi.waitFor(() => {
        expect(data.value).toEqual(testData)
      })

      expect(mockGet).toHaveBeenCalled()
    })
  })

  describe('响应拦截器 - 401 处理', () => {
    it('收到 401 响应时，token 被清掉、页面跳到登录页', async () => {
      localStorage.setItem('token', 'test-token')
      const originalLocation = window.location.href

      Object.defineProperty(window, 'location', {
        value: { href: originalLocation },
        writable: true,
      })

      const error401 = {
        response: {
          status: 401,
          data: { message: 'Unauthorized' },
        },
      }

      await expect(responseRejectedRef.current(error401)).rejects.toEqual(error401)

      expect(localStorage.getItem('token')).toBeNull()
      expect(window.location.href).toBe('/login')

      Object.defineProperty(window, 'location', {
        value: { href: originalLocation },
        writable: true,
      })
    })

    it('非 401 错误不会清除 token 和跳转', async () => {
      localStorage.setItem('token', 'test-token')
      const originalLocation = window.location.href

      const error500 = {
        response: {
          status: 500,
          data: { message: 'Server Error' },
        },
      }

      await expect(responseRejectedRef.current(error500)).rejects.toEqual(error500)

      expect(localStorage.getItem('token')).toBe('test-token')
      expect(window.location.href).toBe(originalLocation)
    })
  })

  describe('请求拦截器', () => {
    it('请求拦截器正确添加 token', async () => {
      localStorage.setItem('token', 'test-token')

      const config = { headers: {} }
      const result = requestFulfilledRef.current(config)

      expect(result.headers.Authorization).toBe('Bearer test-token')
    })

    it('请求拦截器没有 token 时不添加 Authorization', async () => {
      localStorage.removeItem('token')

      const config = { headers: {} }
      const result = requestFulfilledRef.current(config)

      expect(result.headers.Authorization).toBeUndefined()
    })
  })
})
