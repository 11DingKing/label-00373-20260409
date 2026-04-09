<template>
  <a-layout class="app-layout" style="min-height: 100vh">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      class="app-sider"
      :width="240"
    >
      <div class="logo-container">
        <div class="logo-icon">
          <ShopOutlined />
        </div>
        <transition name="fade">
          <h2 v-if="!collapsed" class="logo-text">供应链管理</h2>
        </transition>
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        theme="dark"
        mode="inline"
        :items="menuItems"
        @click="handleMenuClick"
        class="app-menu"
      />
    </a-layout-sider>
    <a-layout class="app-main-layout">
      <a-layout-header class="app-header">
        <div class="header-left">
          <a-button
            type="text"
            @click="collapsed = !collapsed"
            class="collapse-btn"
            size="large"
          >
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </a-button>
          <a-breadcrumb class="breadcrumb">
            <a-breadcrumb-item>首页</a-breadcrumb-item>
            <a-breadcrumb-item>{{ currentPageTitle }}</a-breadcrumb-item>
          </a-breadcrumb>
        </div>
        <div class="header-right">
          <a-dropdown placement="bottomRight">
            <div class="user-info">
              <a-avatar :size="32" class="user-avatar">
                <UserOutlined />
              </a-avatar>
              <span class="user-name">{{ authStore.user?.name || '用户' }}</span>
              <DownOutlined class="dropdown-icon" />
            </div>
            <template #overlay>
              <a-menu class="user-menu">
                <a-menu-item key="logout" @click="handleLogout">
                  <LogoutOutlined /> 退出登录
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </a-layout-header>
      <a-layout-content class="app-content">
        <div class="content-wrapper">
          <transition name="fade" mode="out-in">
            <router-view />
          </transition>
        </div>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, computed, watch, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UserOutlined,
  DownOutlined,
  LogoutOutlined,
  DashboardOutlined,
  ShopOutlined,
  AppstoreOutlined,
  DatabaseOutlined,
  DollarOutlined,
  FileTextOutlined,
} from '@ant-design/icons-vue'
import { useAuthStore } from '@stores/auth'
import { useLogout } from '@hooks/useAuth'
import { toast } from '@utils/toast'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const collapsed = ref(false)
const selectedKeys = ref<string[]>([])

const pageTitleMap: Record<string, string> = {
  '/dashboard': '仪表盘',
  '/suppliers': '供应商管理',
  '/material-categories': '物料品类管理',
  '/materials': '物料管理',
  '/pricing': '定价管理',
  '/contracts': '合同管理',
}

const currentPageTitle = computed(() => {
  return pageTitleMap[route.path] || '首页'
})

const menuItems = [
  {
    key: '/dashboard',
    icon: () => h(DashboardOutlined),
    label: '仪表盘',
  },
  {
    key: '/suppliers',
    icon: () => h(ShopOutlined),
    label: '供应商管理',
  },
  {
    key: '/material-categories',
    icon: () => h(AppstoreOutlined),
    label: '物料品类管理',
  },
  {
    key: '/materials',
    icon: () => h(DatabaseOutlined),
    label: '物料管理',
  },
  {
    key: '/pricing',
    icon: () => h(DollarOutlined),
    label: '定价管理',
  },
  {
    key: '/contracts',
    icon: () => h(FileTextOutlined),
    label: '合同管理',
  },
]

watch(
  () => route.path,
  (path) => {
    selectedKeys.value = [path]
  },
  { immediate: true }
)

const handleMenuClick = ({ key }: { key: string }) => {
  router.push(key)
}

const { execute: logout } = useLogout({
  onSuccess: () => {
    authStore.clearAuth()
    toast.success('已退出登录', '感谢您的使用')
    setTimeout(() => {
      router.push('/login')
    }, 500)
  },
  onError: () => {
    authStore.clearAuth()
    router.push('/login')
  },
})

const handleLogout = () => {
  logout()
}
</script>

<style scoped>
.app-layout {
  background: #f0f2f5;
}

.app-sider {
  background: linear-gradient(180deg, #1f2937 0%, #111827 100%);
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
}

.logo-container {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  gap: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  flex-shrink: 0;
}

.logo-text {
  color: white;
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}

.app-menu {
  border-right: none;
  background: transparent;
  padding: 16px 0;
}

.app-menu :deep(.ant-menu-item) {
  margin: 4px 12px;
  border-radius: 8px;
  height: 48px;
  line-height: 48px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.app-menu :deep(.ant-menu-item:hover) {
  background: rgba(255, 255, 255, 0.1) !important;
}

.app-menu :deep(.ant-menu-item-selected) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
}

.app-menu :deep(.ant-menu-item-selected:hover) {
  background: linear-gradient(135deg, #7b8eef 0%, #8a5db3 100%) !important;
}

.app-menu :deep(.ant-menu-item::after) {
  display: none;
}

.app-menu :deep(.ant-menu-title-content) {
  transition: all 0.3s ease;
}

.app-main-layout {
  background: #f0f2f5;
}

.app-header {
  background: #ffffff;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.collapse-btn {
  font-size: 18px;
  color: #595959;
  transition: all 0.3s;
}

.collapse-btn:hover {
  color: #1890ff;
  background: #f0f7ff;
}

.breadcrumb {
  font-size: 14px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.user-info:hover {
  background: #f5f5f5;
}

.user-avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.user-name {
  font-weight: 500;
  color: #262626;
}

.dropdown-icon {
  font-size: 12px;
  color: #8c8c8c;
  transition: transform 0.3s;
}

.user-info:hover .dropdown-icon {
  transform: rotate(180deg);
}

.user-menu {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 8px 0;
}

.app-content {
  margin: 0;
  padding: 0;
  background: #f0f2f5;
}

.content-wrapper {
  padding: 24px;
  min-height: calc(100vh - 64px);
}
</style>
