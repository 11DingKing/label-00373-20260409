<template>
  <a-form
    :model="formData"
    :rules="rules"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    ref="formRef"
  >
    <a-form-item label="物料" name="materialId">
      <a-select v-model:value="formData.materialId" placeholder="请选择物料">
        <a-select-option
          v-for="material in materials"
          :key="material.id"
          :value="material.id"
        >
          {{ material.name }} ({{ material.code }})
        </a-select-option>
      </a-select>
    </a-form-item>
    <a-form-item label="供应商" name="supplierId">
      <a-select v-model:value="formData.supplierId" placeholder="请选择供应商">
        <a-select-option
          v-for="supplier in suppliers"
          :key="supplier.id"
          :value="supplier.id"
        >
          {{ supplier.name }} ({{ supplier.code }})
        </a-select-option>
      </a-select>
    </a-form-item>
    <a-form-item label="价格" name="price">
      <a-input-number
        v-model:value="formData.price"
        placeholder="请输入价格"
        :min="0"
        :precision="2"
        style="width: 100%"
      />
    </a-form-item>
    <a-form-item label="货币" name="currency">
      <a-select v-model:value="formData.currency" placeholder="请选择货币">
        <a-select-option value="CNY">人民币 (CNY)</a-select-option>
        <a-select-option value="USD">美元 (USD)</a-select-option>
        <a-select-option value="EUR">欧元 (EUR)</a-select-option>
      </a-select>
    </a-form-item>
    <a-form-item label="生效日期" name="effectiveDate">
      <a-date-picker
        v-model:value="formData.effectiveDate"
        placeholder="请选择生效日期"
        style="width: 100%"
        value-format="YYYY-MM-DD"
      />
    </a-form-item>
    <a-form-item label="失效日期" name="expiryDate">
      <a-date-picker
        v-model:value="formData.expiryDate"
        placeholder="请选择失效日期（可选）"
        style="width: 100%"
        value-format="YYYY-MM-DD"
        allow-clear
      />
    </a-form-item>
    <a-form-item label="状态" name="status">
      <a-select v-model:value="formData.status" placeholder="请选择状态">
        <a-select-option value="active">启用</a-select-option>
        <a-select-option value="inactive">禁用</a-select-option>
      </a-select>
    </a-form-item>
  </a-form>
</template>

<script setup lang="ts">
import { ref, watch, type PropType } from 'vue'
import dayjs, { type Dayjs } from 'dayjs'
import type { Pricing } from '@hooks/usePricing'
import type { Material } from '@hooks/useMaterials'
import type { Supplier } from '@hooks/useSuppliers'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<Pricing>>,
    default: () => ({}),
  },
  materials: {
    type: Array as PropType<Material[]>,
    default: () => [],
  },
  suppliers: {
    type: Array as PropType<Supplier[]>,
    default: () => [],
  },
})

const getInitialFormData = () => ({
  materialId: '',
  supplierId: '',
  price: 0,
  currency: 'CNY',
  effectiveDate: dayjs().format('YYYY-MM-DD'),
  expiryDate: null,
  status: 'active',
})

const formRef = ref()
const formData = ref<Partial<Pricing & { effectiveDate: Dayjs | string; expiryDate: Dayjs | string | null }>>(getInitialFormData())

const rules = {
  materialId: [{ required: true, message: '请选择物料', trigger: 'change' }],
  supplierId: [{ required: true, message: '请选择供应商', trigger: 'change' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  currency: [{ required: true, message: '请选择货币', trigger: 'change' }],
  effectiveDate: [{ required: true, message: '请选择生效日期', trigger: 'change' }],
}

watch(
  () => props.modelValue,
  (val) => {
    if (val && Object.keys(val).length > 0) {
      formData.value = {
        ...getInitialFormData(),
        ...val,
        effectiveDate: val.effectiveDate ? dayjs(val.effectiveDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
        expiryDate: val.expiryDate ? dayjs(val.expiryDate).format('YYYY-MM-DD') : null,
      }
    } else {
      formData.value = getInitialFormData()
      formRef.value?.resetFields()
    }
  },
  { immediate: true }
)

defineExpose({
  validate: () => formRef.value?.validate(),
  resetFields: () => {
    formData.value = getInitialFormData()
    formRef.value?.resetFields()
  },
  getFieldsValue: () => formData.value,
})
</script>
