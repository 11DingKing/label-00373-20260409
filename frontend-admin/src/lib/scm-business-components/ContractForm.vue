<template>
  <a-form
    :model="formData"
    :rules="rules"
    ref="formRef"
    layout="vertical"
    class="contract-form"
  >
    <div class="form-section">
      <div class="section-title">基本信息</div>
      <a-row :gutter="24">
        <a-col :span="12">
          <a-form-item label="合同编号" name="contractNo">
            <a-input v-model:value="formData.contractNo" placeholder="请输入合同编号" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="合同标题" name="title">
            <a-input v-model:value="formData.title" placeholder="请输入合同标题" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="24">
        <a-col :span="12">
          <a-form-item label="供应商" name="supplierId">
            <a-select v-model:value="formData.supplierId" placeholder="请选择供应商" show-search option-filter-prop="label" :getPopupContainer="(triggerNode) => triggerNode.parentNode">
              <a-select-option
                v-for="supplier in suppliers"
                :key="supplier.id"
                :value="supplier.id"
                :label="supplier.name"
              >
                {{ supplier.name }} ({{ supplier.code }})
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="货币" name="currency">
            <a-select v-model:value="formData.currency" placeholder="请选择货币" :getPopupContainer="(triggerNode) => triggerNode.parentNode">
              <a-select-option value="CNY">人民币 (CNY)</a-select-option>
              <a-select-option value="USD">美元 (USD)</a-select-option>
              <a-select-option value="EUR">欧元 (EUR)</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="24">
        <a-col :span="8">
          <a-form-item label="开始日期" name="startDate">
            <a-date-picker
              v-model:value="formData.startDate"
              placeholder="请选择开始日期"
              style="width: 100%"
              value-format="YYYY-MM-DD"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="结束日期" name="endDate">
            <a-date-picker
              v-model:value="formData.endDate"
              placeholder="请选择结束日期"
              style="width: 100%"
              value-format="YYYY-MM-DD"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="状态" name="status">
            <a-select v-model:value="formData.status" placeholder="请选择状态" :getPopupContainer="(triggerNode) => triggerNode.parentNode">
              <a-select-option value="draft">草稿</a-select-option>
              <a-select-option value="active">生效</a-select-option>
              <a-select-option value="expired">已过期</a-select-option>
              <a-select-option value="terminated">已终止</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
    </div>

    <div class="form-section">
      <div class="section-header">
        <div class="section-title">合同明细</div>
        <a-button type="primary" ghost @click="addItem" size="small">
          <template #icon><PlusOutlined /></template>
          添加明细
        </a-button>
      </div>
      <a-table
        :columns="itemColumns"
        :data-source="formData.items"
        :pagination="false"
        size="small"
        class="items-table"
        :locale="{ emptyText: '暂无明细，点击上方按钮添加' }"
      >
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.key === 'materialId'">
            <a-select
              v-model:value="record.materialId"
              placeholder="选择物料"
              style="width: 100%"
              show-search
              option-filter-prop="label"
              :getPopupContainer="(triggerNode) => triggerNode.parentNode"
              @change="updateItemTotal(index)"
            >
              <a-select-option
                v-for="material in materials"
                :key="material.id"
                :value="material.id"
                :label="material.name"
              >
                {{ material.name }}
              </a-select-option>
            </a-select>
          </template>
          <template v-else-if="column.key === 'quantity'">
            <a-input-number
              v-model:value="record.quantity"
              :min="0"
              style="width: 100%"
              @change="updateItemTotal(index)"
            />
          </template>
          <template v-else-if="column.key === 'unit'">
            <span class="unit-text">{{ record.unit || '-' }}</span>
          </template>
          <template v-else-if="column.key === 'unitPrice'">
            <a-input-number
              v-model:value="record.unitPrice"
              :min="0"
              :precision="2"
              style="width: 100%"
              @change="updateItemTotal(index)"
            />
          </template>
          <template v-else-if="column.key === 'totalPrice'">
            <span class="price-text">{{ (record.totalPrice || 0).toFixed(2) }}</span>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-button type="link" danger size="small" @click="removeItem(index)">
              <template #icon><DeleteOutlined /></template>
            </a-button>
          </template>
        </template>
        <template #summary v-if="formData.items && formData.items.length > 0">
          <a-table-summary-row>
            <a-table-summary-cell :col-span="4" class="summary-label">合计金额</a-table-summary-cell>
            <a-table-summary-cell :col-span="2" class="summary-value">
              <span class="currency">{{ formData.currency || 'CNY' }}</span>
              <span class="amount">{{ (formData.amount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</span>
            </a-table-summary-cell>
          </a-table-summary-row>
        </template>
      </a-table>
    </div>
  </a-form>
</template>

<script setup lang="ts">
import { ref, watch, type PropType } from 'vue'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons-vue'
import dayjs from 'dayjs'
import type { Contract } from '@hooks/useContracts'
import type { Supplier } from '@hooks/useSuppliers'
import type { Material } from '@hooks/useMaterials'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<Contract>>,
    default: () => ({}),
  },
  suppliers: {
    type: Array as PropType<Supplier[]>,
    default: () => [],
  },
  materials: {
    type: Array as PropType<Material[]>,
    default: () => [],
  },
})

const getInitialFormData = () => ({
  contractNo: '',
  title: '',
  supplierId: '',
  startDate: dayjs().format('YYYY-MM-DD'),
  endDate: dayjs().add(1, 'year').format('YYYY-MM-DD'),
  currency: 'CNY',
  status: 'draft' as const,
  items: [],
  amount: 0,
})

const formRef = ref()
const formData = ref<Partial<Contract & { startDate: string; endDate: string }>>(getInitialFormData())

const rules = {
  contractNo: [{ required: true, message: '请输入合同编号', trigger: 'blur' }],
  title: [{ required: true, message: '请输入合同标题', trigger: 'blur' }],
  supplierId: [{ required: true, message: '请选择供应商', trigger: 'change' }],
  startDate: [{ required: true, message: '请选择开始日期', trigger: 'change' }],
  endDate: [{ required: true, message: '请选择结束日期', trigger: 'change' }],
  currency: [{ required: true, message: '请选择货币', trigger: 'change' }],
}

const itemColumns = [
  { title: '物料', key: 'materialId', width: '30%' },
  { title: '数量', key: 'quantity', width: '15%' },
  { title: '单位', key: 'unit', width: '10%' },
  { title: '单价', key: 'unitPrice', width: '15%' },
  { title: '总价', key: 'totalPrice', width: '15%' },
  { title: '', key: 'action', width: '15%', align: 'center' },
]

const addItem = () => {
  if (!formData.value.items) {
    formData.value.items = []
  }
  formData.value.items.push({
    id: '',
    materialId: '',
    materialName: '',
    quantity: 0,
    unit: '',
    unitPrice: 0,
    totalPrice: 0,
  })
}

const removeItem = (index: number) => {
  if (formData.value.items) {
    formData.value.items.splice(index, 1)
    updateTotalAmount()
  }
}

const updateItemTotal = (index: number) => {
  if (formData.value.items && formData.value.items[index]) {
    const item = formData.value.items[index]
    const material = props.materials.find((m) => m.id === item.materialId)
    if (material) {
      item.materialName = material.name
      item.unit = material.unit
    }
    item.totalPrice = (item.quantity || 0) * (item.unitPrice || 0)
    updateTotalAmount()
  }
}

const updateTotalAmount = () => {
  if (formData.value.items) {
    formData.value.amount = formData.value.items.reduce(
      (sum, item) => sum + (item.totalPrice || 0),
      0
    )
  }
}

watch(
  () => props.modelValue,
  (val) => {
    if (val && Object.keys(val).length > 0) {
      formData.value = {
        ...getInitialFormData(),
        ...val,
        startDate: val.startDate ? dayjs(val.startDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
        endDate: val.endDate ? dayjs(val.endDate).format('YYYY-MM-DD') : dayjs().add(1, 'year').format('YYYY-MM-DD'),
        items: val.items ? [...val.items] : [],
      }
      updateTotalAmount()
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

<style scoped>
.contract-form {
  max-height: 70vh;
  overflow-y: auto;
  padding-right: 8px;
}

.form-section {
  background: #fafafa;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
}

.form-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #262626;
  margin-bottom: 16px;
  padding-left: 8px;
  border-left: 3px solid #1890ff;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header .section-title {
  margin-bottom: 0;
}

.items-table {
  background: #fff;
  border-radius: 6px;
}

.items-table :deep(.ant-table-thead > tr > th) {
  background: #f5f5f5;
  font-weight: 500;
  font-size: 13px;
  padding: 10px 12px;
}

.items-table :deep(.ant-table-tbody > tr > td) {
  padding: 8px 12px;
}

.unit-text {
  color: #8c8c8c;
}

.price-text {
  font-weight: 500;
  color: #52c41a;
}

.summary-label {
  text-align: right;
  font-weight: 600;
  color: #262626;
}

.summary-value {
  font-weight: 600;
  font-size: 15px;
}

.summary-value .currency {
  color: #8c8c8c;
  margin-right: 4px;
}

.summary-value .amount {
  color: #1890ff;
}
</style>
