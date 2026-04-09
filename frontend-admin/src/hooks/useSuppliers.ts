import { useGet, usePost, usePut, useDelete, type UseRequestOptions } from './useRequest'

export interface Supplier {
  id: string
  name: string
  code: string
  contact: string
  phone: string
  email: string
  address: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface SupplierListParams {
  page?: number
  pageSize?: number
  keyword?: string
  status?: string
}

export interface SupplierListResponse {
  list: Supplier[]
  total: number
  page: number
  pageSize: number
}

/**
 * 获取供应商列表 hook
 */
export function useSupplierList(options?: UseRequestOptions<SupplierListResponse>) {
  return useGet<SupplierListResponse>('/suppliers', undefined, options)
}

/**
 * 获取供应商详情 hook
 */
export function useSupplierDetail(options?: UseRequestOptions<Supplier>) {
  return useGet<Supplier>('/suppliers/:id', undefined, options)
}

/**
 * 创建供应商 hook
 */
export function useCreateSupplier(options?: UseRequestOptions<Supplier>) {
  return usePost<Supplier>('/suppliers', undefined, options)
}

/**
 * 更新供应商 hook
 */
export function useUpdateSupplier(options?: UseRequestOptions<Supplier>) {
  return usePut<Supplier>('/suppliers/:id', undefined, options)
}

/**
 * 删除供应商 hook
 */
export function useDeleteSupplier(options?: UseRequestOptions<void>) {
  return useDelete('/suppliers/:id', undefined, options)
}
