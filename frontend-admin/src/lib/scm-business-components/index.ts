/**
 * SCM 业务组件库
 *
 * 本目录模拟 @scm/business-components 业务组件库
 * 提供供应链管理系统所需的标准业务组件
 *
 * 使用方式：
 * import { ContractForm, SupplierForm } from '@scm/business-components'
 */

// 合同表单组件
export { default as ContractForm } from "./ContractForm.vue";

// 供应商表单组件
export { default as SupplierForm } from "./SupplierForm.vue";

// 物料表单组件
export { default as MaterialForm } from "./MaterialForm.vue";

// 定价表单组件
export { default as PricingForm } from "./PricingForm.vue";

// 物料品类表单组件
export { default as MaterialCategoryForm } from "./MaterialCategoryForm.vue";
