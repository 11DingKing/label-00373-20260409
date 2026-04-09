<template>
  <a-form
    :model="formData"
    :rules="rules"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    ref="formRef"
  >
    <a-form-item label="物料名称" name="name">
      <a-input v-model:value="formData.name" placeholder="请输入物料名称" />
    </a-form-item>
    <a-form-item label="物料编码" name="code">
      <a-input v-model:value="formData.code" placeholder="请输入物料编码" />
    </a-form-item>
    <a-form-item label="物料品类" name="categoryId">
      <a-select v-model:value="formData.categoryId" placeholder="请选择物料品类">
        <a-select-option
          v-for="category in categories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </a-select-option>
      </a-select>
    </a-form-item>
    <a-form-item label="单位" name="unit">
      <a-input v-model:value="formData.unit" placeholder="请输入单位" />
    </a-form-item>
    <a-form-item label="规格" name="specification">
      <a-input v-model:value="formData.specification" placeholder="请输入规格" />
    </a-form-item>
    <a-form-item label="描述" name="description">
      <a-textarea v-model:value="formData.description" placeholder="请输入描述" :rows="3" />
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
import type { Material } from '@hooks/useMaterials'
import type { MaterialCategory } from '@hooks/useMaterialCategories'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<Material>>,
    default: () => ({}),
  },
  categories: {
    type: Array as PropType<MaterialCategory[]>,
    default: () => [],
  },
})

const getInitialFormData = () => ({
  name: '',
  code: '',
  categoryId: '',
  unit: '',
  specification: '',
  description: '',
  status: 'active',
})

const formRef = ref()
const formData = ref<Partial<Material>>(getInitialFormData())

const rules = {
  name: [{ required: true, message: '请输入物料名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入物料编码', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择物料品类', trigger: 'change' }],
  unit: [{ required: true, message: '请输入单位', trigger: 'blur' }],
}

watch(
  () => props.modelValue,
  (val) => {
    if (val && Object.keys(val).length > 0) {
      formData.value = { ...getInitialFormData(), ...val }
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
