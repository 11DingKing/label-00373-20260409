import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useLogin, useRegister } from "@hooks/useAuth";
import {
  setupMockWithAppProvider,
  cleanupMockEnvironment,
} from "../helpers/setupMock";

describe("用户注册和登录集成测试", () => {
  beforeEach(() => {
    // 使用 AppProvider 组件初始化 mock 环境
    setupMockWithAppProvider({ mockDelay: 0 });
  });

  afterEach(() => {
    cleanupMockEnvironment();
  });

  it("应该能够注册新用户", async () => {
    const { execute: register } = useRegister();

    const user = await register({
      username: "testuser",
      password: "password123",
      email: "test@example.com",
      name: "测试用户",
    });

    expect(user).toBeDefined();
    expect(user.username).toBe("testuser");
    expect(user.email).toBe("test@example.com");
    expect(user.name).toBe("测试用户");
  });

  it("应该能够登录", async () => {
    const { execute: login } = useLogin();

    const result = await login({
      username: "testuser",
      password: "password123",
    });

    expect(result).toBeDefined();
    expect(result.token).toBeDefined();
    expect(result.user).toBeDefined();
    expect(result.user.username).toBe("testuser");
  });

  it("注册后应该能够登录", async () => {
    // 先注册
    const { execute: register } = useRegister();
    await register({
      username: "newuser",
      password: "newpassword",
      email: "new@example.com",
      name: "新用户",
    });

    // 再登录
    const { execute: login } = useLogin();
    const result = await login({
      username: "newuser",
      password: "newpassword",
    });

    expect(result.token).toBeDefined();
    expect(result.user.username).toBe("newuser");
  });
});
