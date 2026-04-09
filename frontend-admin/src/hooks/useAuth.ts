import { usePost, useGet, type UseRequestOptions } from './useRequest'

export interface LoginParams {
  username: string
  password: string
}

export interface RegisterParams {
  username: string
  password: string
  email: string
  name: string
}

export interface UserInfo {
  id: string
  username: string
  email: string
  name: string
}

export interface LoginResponse {
  token: string
  user: UserInfo
}

/**
 * 登录 hook
 */
export function useLogin(options?: UseRequestOptions<LoginResponse>) {
  return usePost<LoginResponse>('/auth/login', undefined, options)
}

/**
 * 注册 hook
 */
export function useRegister(options?: UseRequestOptions<UserInfo>) {
  return usePost<UserInfo>('/auth/register', undefined, options)
}

/**
 * 获取当前用户信息 hook
 */
export function useCurrentUser(options?: UseRequestOptions<UserInfo>) {
  return useGet<UserInfo>('/auth/me', undefined, options)
}

/**
 * 登出 hook
 */
export function useLogout(options?: UseRequestOptions<void>) {
  return usePost('/auth/logout', undefined, options)
}
