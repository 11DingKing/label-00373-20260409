import { useGet, usePost, usePut, useDelete, type UseRequestOptions } from './useRequest'

export interface Material {
  id: string
  name: string
  code: string
  categoryId: string
  categoryName: string
  unit: string
  specification: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface MaterialListParams {
  page?: number
  pageSize?: number
  keyword?: string
  categoryId?: string
  status?: string
}

export interface MaterialListResponse {
  list: Material[]
  total: number
  page: number
  pageSize: number
}

/**
 * 获取物料列表 hook
 */
export function useMaterialList(options?: UseRequestOptions<MaterialListResponse>) {
  return useGet<MaterialListResponse>('/materials', undefined, options)
}

/**
 * 获取物料详情 hook
 */
export function useMaterialDetail(options?: UseRequestOptions<Material>) {
  return useGet<Material>('/materials/:id', undefined, options)
}

/**
 * 创建物料 hook
 */
export function useCreateMaterial(options?: UseRequestOptions<Material>) {
  return usePost<Material>('/materials', undefined, options)
}

/**
 * 更新物料 hook
 */
export function useUpdateMaterial(options?: UseRequestOptions<Material>) {
  return usePut<Material>('/materials/:id', undefined, options)
}

/**
 * 删除物料 hook
 */
export function useDeleteMaterial(options?: UseRequestOptions<void>) {
  return useDelete('/materials/:id', undefined, options)
}
