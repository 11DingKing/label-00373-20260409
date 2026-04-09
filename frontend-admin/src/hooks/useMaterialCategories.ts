import { useGet, usePost, usePut, useDelete, type UseRequestOptions } from './useRequest'

export interface MaterialCategory {
  id: string
  name: string
  code: string
  parentId: string | null
  description: string
  createdAt: string
  updatedAt: string
}

export interface MaterialCategoryListParams {
  page?: number
  pageSize?: number
  keyword?: string
  parentId?: string | null
}

export interface MaterialCategoryListResponse {
  list: MaterialCategory[]
  total: number
  page: number
  pageSize: number
}

/**
 * 获取物料品类列表 hook
 */
export function useMaterialCategoryList(options?: UseRequestOptions<MaterialCategoryListResponse>) {
  return useGet<MaterialCategoryListResponse>('/material-categories', undefined, options)
}

/**
 * 获取物料品类详情 hook
 */
export function useMaterialCategoryDetail(options?: UseRequestOptions<MaterialCategory>) {
  return useGet<MaterialCategory>('/material-categories/:id', undefined, options)
}

/**
 * 创建物料品类 hook
 */
export function useCreateMaterialCategory(options?: UseRequestOptions<MaterialCategory>) {
  return usePost<MaterialCategory>('/material-categories', undefined, options)
}

/**
 * 更新物料品类 hook
 */
export function useUpdateMaterialCategory(options?: UseRequestOptions<MaterialCategory>) {
  return usePut<MaterialCategory>('/material-categories/:id', undefined, options)
}

/**
 * 删除物料品类 hook
 */
export function useDeleteMaterialCategory(options?: UseRequestOptions<void>) {
  return useDelete('/material-categories/:id', undefined, options)
}
