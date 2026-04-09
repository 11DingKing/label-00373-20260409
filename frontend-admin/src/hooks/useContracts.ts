import { useGet, usePost, usePut, useDelete, type UseRequestOptions } from './useRequest'

export interface Contract {
  id: string
  contractNo: string
  supplierId: string
  supplierName: string
  title: string
  startDate: string
  endDate: string
  amount: number
  currency: string
  status: 'draft' | 'active' | 'expired' | 'terminated'
  items: ContractItem[]
  createdAt: string
  updatedAt: string
}

export interface ContractItem {
  id: string
  materialId: string
  materialName: string
  quantity: number
  unit: string
  unitPrice: number
  totalPrice: number
}

export interface ContractListParams {
  page?: number
  pageSize?: number
  keyword?: string
  supplierId?: string
  status?: string
}

export interface ContractListResponse {
  list: Contract[]
  total: number
  page: number
  pageSize: number
}

/**
 * 获取合同列表 hook
 */
export function useContractList(options?: UseRequestOptions<ContractListResponse>) {
  return useGet<ContractListResponse>('/contracts', undefined, options)
}

/**
 * 获取合同详情 hook
 */
export function useContractDetail(options?: UseRequestOptions<Contract>) {
  return useGet<Contract>('/contracts/:id', undefined, options)
}

/**
 * 创建合同 hook
 */
export function useCreateContract(options?: UseRequestOptions<Contract>) {
  return usePost<Contract>('/contracts', undefined, options)
}

/**
 * 更新合同 hook
 */
export function useUpdateContract(options?: UseRequestOptions<Contract>) {
  return usePut<Contract>('/contracts/:id', undefined, options)
}

/**
 * 删除合同 hook
 */
export function useDeleteContract(options?: UseRequestOptions<void>) {
  return useDelete('/contracts/:id', undefined, options)
}

/**
 * 导出合同模板 hook
 */
export function useExportContractTemplate(options?: UseRequestOptions<Blob>) {
  return useGet<Blob>('/contracts/:id/export', { responseType: 'blob' }, options)
}
