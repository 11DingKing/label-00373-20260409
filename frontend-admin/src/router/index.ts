import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@stores/auth'

/**
 * 路由元信息类型定义
 */
declare module 'vue-router' {
  interface RouteMeta {
    /** 是否需要登录认证，默认 true */
    requiresAuth?: boolean
    /** 页面标题 */
    title?: string
  }
}

/**
 * 白名单路由 - 无需登录即可访问
 */
const WHITE_LIST = ['/login', '/register']

/**
 * 路由配置
 */
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@views/Login.vue'),
    meta: { requiresAuth: false, title: '登录' },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@views/Register.vue'),
    meta: { requiresAuth: false, title: '注册' },
  },
  {
    path: '/',
    component: () => import('@views/Layout.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@views/Dashboard.vue'),
        meta: { title: '仪表盘' },
      },
      {
        path: 'suppliers',
        name: 'Suppliers',
        component: () => import('@views/Suppliers.vue'),
        meta: { title: '供应商管理' },
      },
      {
        path: 'material-categories',
        name: 'MaterialCategories',
        component: () => import('@views/MaterialCategories.vue'),
        meta: { title: '物料品类管理' },
      },
      {
        path: 'materials',
        name: 'Materials',
        component: () => import('@views/Materials.vue'),
        meta: { title: '物料管理' },
      },
      {
        path: 'pricing',
        name: 'Pricing',
        component: () => import('@views/Pricing.vue'),
        meta: { title: '定价管理' },
      },
      {
        path: 'contracts',
        name: 'Contracts',
        component: () => import('@views/Contracts.vue'),
        meta: { title: '合同管理' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

/**
 * 检查路由是否需要认证
 */
function requiresAuthentication(to: RouteLocationNormalized): boolean {
  // 白名单路由不需要认证
  if (WHITE_LIST.includes(to.path)) {
    return false
  }
  // 检查路由 meta 配置
  return to.matched.some((record) => record.meta.requiresAuth !== false)
}

/**
 * 全局前置守卫 - 权限控制
 * 
 * 权限控制逻辑：
 * 1. 白名单路由（登录、注册）无需认证，直接放行
 * 2. 已登录用户访问登录/注册页，重定向到首页
 * 3. 未登录用户访问需要认证的页面，重定向到登录页并记录原目标地址
 * 4. 其他情况正常放行
 */
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const needsAuth = requiresAuthentication(to)

  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 供应链管理系统`
  }

  // 情况1：已登录用户访问登录/注册页 -> 重定向到首页
  if (isAuthenticated && WHITE_LIST.includes(to.path)) {
    console.log('[Router Guard] 已登录用户访问登录页，重定向到首页')
    next({ path: '/' })
    return
  }

  // 情况2：未登录用户访问需要认证的页面 -> 重定向到登录页
  if (!isAuthenticated && needsAuth) {
    console.log('[Router Guard] 未登录用户访问受保护页面，重定向到登录页')
    next({
      path: '/login',
      query: to.fullPath !== '/' ? { redirect: to.fullPath } : undefined,
    })
    return
  }

  // 情况3：正常放行
  next()
})

/**
 * 全局后置钩子 - 可用于页面访问统计等
 */
router.afterEach((to) => {
  // 滚动到页面顶部
  window.scrollTo(0, 0)
  console.log(`[Router] 导航到: ${to.path}`)
})

export default router
