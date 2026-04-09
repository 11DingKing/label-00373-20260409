import { useGet, usePost, usePut, useDelete, type UseRequestOptions } from './useRequest'

export interface Pricing {
  id: string
  materialId: string
  materialName: string
  supplierId: string
  supplierName: string
  price: number
  currency: string
  effectiveDate: string
  expiryDate: string | null
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface PricingListParams {
  page?: number
  pageSize?: number
  keyword?: string
  materialId?: string
  supplierId?: string
  status?: string
}

export interface PricingListResponse {
  list: Pricing[]
  total: number
  page: number
  pageSize: number
}

/**
 * 获取定价列表 hook
 */
export function usePricingList(options?: UseRequestOptions<PricingListResponse>) {
  return useGet<PricingListResponse>('/pricing', undefined, options)
}

/**
 * 获取定价详情 hook
 */
export function usePricingDetail(options?: UseRequestOptions<Pricing>) {
  return useGet<Pricing>('/pricing/:id', undefined, options)
}

/**
 * 创建定价 hook
 */
export function useCreatePricing(options?: UseRequestOptions<Pricing>) {
  return usePost<Pricing>('/pricing', undefined, options)
}

/**
 * 更新定价 hook
 */
export function useUpdatePricing(options?: UseRequestOptions<Pricing>) {
  return usePut<Pricing>('/pricing/:id', undefined, options)
}

/**
 * 删除定价 hook
 */
export function useDeletePricing(options?: UseRequestOptions<void>) {
  return useDelete('/pricing/:id', undefined, options)
}
