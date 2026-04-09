<template>
  <a-form
    :model="formData"
    :rules="rules"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    ref="formRef"
  >
    <a-form-item label="供应商名称" name="name">
      <a-input v-model:value="formData.name" placeholder="请输入供应商名称" />
    </a-form-item>
    <a-form-item label="供应商编码" name="code">
      <a-input v-model:value="formData.code" placeholder="请输入供应商编码" />
    </a-form-item>
    <a-form-item label="联系人" name="contact">
      <a-input v-model:value="formData.contact" placeholder="请输入联系人" />
    </a-form-item>
    <a-form-item label="联系电话" name="phone">
      <a-input v-model:value="formData.phone" placeholder="请输入联系电话" />
    </a-form-item>
    <a-form-item label="邮箱" name="email">
      <a-input v-model:value="formData.email" placeholder="请输入邮箱" />
    </a-form-item>
    <a-form-item label="地址" name="address">
      <a-textarea v-model:value="formData.address" placeholder="请输入地址" :rows="3" />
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
import type { Supplier } from '@hooks/useSuppliers'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<Supplier>>,
    default: () => ({}),
  },
})

const getInitialFormData = () => ({
  name: '',
  code: '',
  contact: '',
  phone: '',
  email: '',
  address: '',
  status: 'active',
})

const formRef = ref()
const formData = ref<Partial<Supplier>>(getInitialFormData())

const rules = {
  name: [{ required: true, message: '请输入供应商名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入供应商编码', trigger: 'blur' }],
  contact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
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
