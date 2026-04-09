<template>
  <div class="dashboard-container">
    <div class="dashboard-header">
      <h1 class="page-title">
        <DashboardOutlined />
        仪表盘
      </h1>
      <p class="page-description">欢迎回来，这里是您的数据概览</p>
    </div>

    <a-row :gutter="[16, 16]" class="stats-row">
      <a-col :xs="24" :sm="12" :md="12" :lg="6">
        <div class="stat-card stat-card-primary" @click="$router.push('/suppliers')">
          <div class="stat-icon">
            <ShopOutlined />
          </div>
          <div class="stat-content">
            <a-statistic
              title="供应商总数"
              :value="stats.suppliers"
              :value-style="{ color: '#fff', fontSize: '32px', fontWeight: 'bold' }"
            />
            <div class="stat-footer">
              <span class="stat-trend">查看详情 →</span>
            </div>
          </div>
        </div>
      </a-col>
      <a-col :xs="24" :sm="12" :md="12" :lg="6">
        <div class="stat-card stat-card-secondary" @click="$router.push('/materials')">
          <div class="stat-icon">
            <DatabaseOutlined />
          </div>
          <div class="stat-content">
            <a-statistic
              title="物料总数"
              :value="stats.materials"
              :value-style="{ color: '#fff', fontSize: '32px', fontWeight: 'bold' }"
            />
            <div class="stat-footer">
              <span class="stat-trend">查看详情 →</span>
            </div>
          </div>
        </div>
      </a-col>
      <a-col :xs="24" :sm="12" :md="12" :lg="6">
        <div class="stat-card stat-card-tertiary" @click="$router.push('/contracts')">
          <div class="stat-icon">
            <FileTextOutlined />
          </div>
          <div class="stat-content">
            <a-statistic
              title="合同总数"
              :value="stats.contracts"
              :value-style="{ color: '#fff', fontSize: '32px', fontWeight: 'bold' }"
            />
            <div class="stat-footer">
              <span class="stat-trend">查看详情 →</span>
            </div>
          </div>
        </div>
      </a-col>
      <a-col :xs="24" :sm="12" :md="12" :lg="6">
        <div class="stat-card stat-card-quaternary" @click="$router.push('/pricing')">
          <div class="stat-icon">
            <DollarOutlined />
          </div>
          <div class="stat-content">
            <a-statistic
              title="活跃定价"
              :value="stats.pricing"
              :value-style="{ color: '#fff', fontSize: '32px', fontWeight: 'bold' }"
            />
            <div class="stat-footer">
              <span class="stat-trend">查看详情 →</span>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>

    <a-row :gutter="[16, 16]" class="quick-actions-row">
      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="action-card" @click="$router.push('/suppliers')">
          <div class="action-content">
            <div class="action-icon primary">
              <ShopOutlined />
            </div>
            <div class="action-info">
              <h3>供应商管理</h3>
              <p>管理您的供应商信息</p>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="action-card" @click="$router.push('/materials')">
          <div class="action-content">
            <div class="action-icon secondary">
              <DatabaseOutlined />
            </div>
            <div class="action-info">
              <h3>物料管理</h3>
              <p>管理物料和品类</p>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="action-card" @click="$router.push('/contracts')">
          <div class="action-content">
            <div class="action-icon tertiary">
              <FileTextOutlined />
            </div>
            <div class="action-info">
              <h3>合同管理</h3>
              <p>查看和管理合同</p>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  DashboardOutlined,
  ShopOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  DollarOutlined,
} from '@ant-design/icons-vue'
import { useSupplierList } from '@hooks/useSuppliers'
import { useMaterialList } from '@hooks/useMaterials'
import { useContractList } from '@hooks/useContracts'
import { usePricingList } from '@hooks/usePricing'

const stats = ref({
  suppliers: 0,
  materials: 0,
  contracts: 0,
  pricing: 0,
})

const { data: supplierData, execute: fetchSuppliers } = useSupplierList()
const { data: materialData, execute: fetchMaterials } = useMaterialList()
const { data: contractData, execute: fetchContracts } = useContractList()
const { data: pricingData, execute: fetchPricing } = usePricingList()

onMounted(async () => {
  try {
    await Promise.all([
      fetchSuppliers({ page: 1, pageSize: 1 }),
      fetchMaterials({ page: 1, pageSize: 1 }),
      fetchContracts({ page: 1, pageSize: 1 }),
      fetchPricing({ page: 1, pageSize: 1 }),
    ])
    stats.value = {
      suppliers: supplierData.value?.total || 0,
      materials: materialData.value?.total || 0,
      contracts: contractData.value?.total || 0,
      pricing: pricingData.value?.total || 0,
    }
  } catch (error) {
    console.error('Failed to fetch stats', error)
  }
})
</script>

<style scoped>
.dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #262626;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-description {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
}

.stats-row {
  margin-bottom: 24px;
}

.stat-card {
  border-radius: 16px;
  padding: 24px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  min-height: 140px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  transition: all 0.5s ease;
}

.stat-card:hover::before {
  top: -30%;
  right: -30%;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.stat-card-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-card-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-card-tertiary {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-card-quaternary {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-icon {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  flex-shrink: 0;
  backdrop-filter: blur(10px);
}

.stat-content {
  flex: 1;
}

.stat-content :deep(.ant-statistic-title) {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin-bottom: 8px;
}

.stat-footer {
  margin-top: 8px;
}

.stat-trend {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.3s;
}

.stat-card:hover .stat-trend {
  transform: translateX(4px);
}

.quick-actions-row {
  margin-top: 24px;
}

.action-card {
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: #1890ff;
}

.action-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.action-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  flex-shrink: 0;
}

.action-icon.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.action-icon.secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.action-icon.tertiary {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.action-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: #262626;
  margin: 0 0 4px 0;
}

.action-info p {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
}
</style>
