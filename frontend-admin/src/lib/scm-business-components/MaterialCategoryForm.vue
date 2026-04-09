<template>
  <a-form
    :model="formData"
    :rules="rules"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    ref="formRef"
  >
    <a-form-item label="品类名称" name="name">
      <a-input v-model:value="formData.name" placeholder="请输入品类名称" />
    </a-form-item>
    <a-form-item label="品类编码" name="code">
      <a-input v-model:value="formData.code" placeholder="请输入品类编码" />
    </a-form-item>
    <a-form-item label="父级品类" name="parentId">
      <a-select
        v-model:value="formData.parentId"
        placeholder="请选择父级品类（可选）"
        allow-clear
      >
        <a-select-option
          v-for="category in parentCategories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </a-select-option>
      </a-select>
    </a-form-item>
    <a-form-item label="描述" name="description">
      <a-textarea
        v-model:value="formData.description"
        placeholder="请输入描述"
        :rows="3"
      />
    </a-form-item>
  </a-form>
</template>

<script setup lang="ts">
import { ref, watch, type PropType } from 'vue'
import type { MaterialCategory } from '@hooks/useMaterialCategories'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<MaterialCategory>>,
    default: () => ({}),
  },
  parentCategories: {
    type: Array as PropType<MaterialCategory[]>,
    default: () => [],
  },
})

const getInitialFormData = () => ({
  name: '',
  code: '',
  parentId: null,
  description: '',
})

const formRef = ref()
const formData = ref<Partial<MaterialCategory>>(getInitialFormData())

const rules = {
  name: [{ required: true, message: '请输入品类名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入品类编码', trigger: 'blur' }],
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
