/**
 * 测试辅助工具 - 使用 AppProvider 初始化 Mock 环境
 *
 * 本模块提供测试环境初始化功能，与 AppProvider 组件使用相同的配置方式，
 * 确保测试环境与应用运行时行为一致。
 */
import { mount, type VueWrapper } from "@vue/test-utils";
import { h, type Component } from "vue";
import AppProvider from "@components/AppProvider.vue";
import { clearMockData } from "@utils/mock";

let appProviderWrapper: VueWrapper | null = null;

/**
 * 使用 AppProvider 组件初始化 Mock 环境
 *
 * @description
 * 通过挂载 AppProvider 组件来初始化 mock 环境，
 * 这与应用中使用 <AppProvider :mock="true"> 的方式一致。
 *
 * @param options 配置选项
 * @param options.mockDelay Mock 请求延迟，默认 0（测试环境无需延迟）
 *
 * @example
 * ```typescript
 * beforeEach(() => {
 *   setupMockWithAppProvider({ mockDelay: 0 })
 * })
 * ```
 */
export function setupMockWithAppProvider(options: { mockDelay?: number } = {}) {
  const { mockDelay = 0 } = options;

  // 清理之前的数据
  clearMockData();
  localStorage.clear();

  // 创建一个包装组件，使用 AppProvider 初始化 mock 环境
  const TestWrapper: Component = {
    name: "TestWrapper",
    render() {
      return h(
        AppProvider,
        {
          mock: true,
          mockDelay,
        },
        () => h("div", { id: "test-app" }, "Test App"),
      );
    },
  };

  // 挂载 AppProvider，触发其 setup 逻辑（初始化 mock 配置）
  appProviderWrapper = mount(TestWrapper, {
    attachTo: document.body,
  });

  return appProviderWrapper;
}

/**
 * 清理 Mock 环境
 *
 * @description
 * 在每个测试用例结束后调用，清理 AppProvider 挂载实例和 localStorage。
 *
 * @example
 * ```typescript
 * afterEach(() => {
 *   cleanupMockEnvironment()
 * })
 * ```
 */
export function cleanupMockEnvironment() {
  if (appProviderWrapper) {
    appProviderWrapper.unmount();
    appProviderWrapper = null;
  }
  localStorage.clear();
}

/**
 * 设置认证 Token
 *
 * @description
 * 用于需要登录认证的测试场景，设置 mock token 以通过认证检查。
 *
 * @param token 认证 token，默认为 'mock_token'
 *
 * @example
 * ```typescript
 * beforeEach(() => {
 *   setupMockWithAppProvider()
 *   setAuthToken('mock_token')
 * })
 * ```
 */
export function setAuthToken(token: string = "mock_token") {
  localStorage.setItem("token", token);
}
