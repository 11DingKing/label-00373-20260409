import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@hooks/useAuth'

/**
 * 认证状态管理
 * 
 * 功能：
 * - 管理用户登录状态（token、用户信息）
 * - 提供认证状态检查
 * - 处理登录/登出逻辑
 */
export const useAuthStore = defineStore('auth', () => {
  // 从 localStorage 恢复 token
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<UserInfo | null>(null)

  /**
   * 是否已认证
   * 检查 token 是否存在且有效
   */
  const isAuthenticated = computed(() => {
    if (!token.value) return false
    // 可以在这里添加 token 过期检查逻辑
    return true
  })

  /**
   * 获取当前用户名
   */
  const username = computed(() => user.value?.username || '')

  /**
   * 设置认证 token
   */
  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  /**
   * 设置用户信息
   */
  function setUser(userInfo: UserInfo) {
    user.value = userInfo
  }

  /**
   * 清除认证状态（登出）
   */
  function clearAuth() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  /**
   * 检查是否有有效的认证状态
   */
  function checkAuth(): boolean {
    const storedToken = localStorage.getItem('token')
    if (storedToken && !token.value) {
      token.value = storedToken
    }
    return isAuthenticated.value
  }

  return {
    token,
    user,
    username,
    isAuthenticated,
    setToken,
    setUser,
    clearAuth,
    checkAuth,
  }
})
