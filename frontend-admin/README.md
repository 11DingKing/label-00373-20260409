# 供应链管理系统 - 管理后台

基于 Vue 3 + TypeScript + Ant Design Vue 构建的供应链管理系统管理后台。

## 技术栈

- Vue 3 + Composition API
- TypeScript
- Ant Design Vue 4.x
- Vite
- Vue Router（含路由守卫）
- Pinia
- @scm/business-components（业务组件库）

## 功能模块

- 用户认证（登录/注册）
- 仪表盘
- 供应商管理（CRUD）
- 物料品类管理（CRUD）
- 物料管理（CRUD）
- 定价管理（CRUD）
- 合同管理（CRUD + 页面级/行级导出模板按钮）

## 业务组件库使用规范

### 规范要求

> **重要**：根据前端开发规范，相关业务组件已在前端组件库中提供，使用任何组件之前需要先查看组件库是否已提供，**尽可能复用组件库中的组件，避免重复开发**。

### 当前状态

✅ **已符合规范**：项目已使用 `@scm/business-components` 业务组件库，所有业务组件均从组件库导入。

### 使用的业务组件

| 组件名                 | 说明             | 使用位置                       |
| ---------------------- | ---------------- | ------------------------------ |
| `ContractForm`         | 合同表单组件     | `views/Contracts.vue`          |
| `SupplierForm`         | 供应商表单组件   | `views/Suppliers.vue`          |
| `MaterialForm`         | 物料表单组件     | `views/Materials.vue`          |
| `PricingForm`          | 定价表单组件     | `views/Pricing.vue`            |
| `MaterialCategoryForm` | 物料品类表单组件 | `views/MaterialCategories.vue` |

### 使用示例

```vue
<script setup lang="ts">
// 从业务组件库导入
import { ContractForm } from "@scm/business-components";
import { SupplierForm } from "@scm/business-components";
</script>

<template>
  <ContractForm
    ref="formRef"
    v-model="formData"
    :suppliers="suppliers"
    :materials="materials"
  />
</template>
```

### 组件库配置

业务组件库通过 Vite 路径别名配置：

```typescript
// vite.config.ts
resolve: {
  alias: {
    '@scm/business-components': resolve(__dirname, 'src/lib/scm-business-components'),
  }
}
```

### 组件接口规范

#### ContractForm 合同表单

```typescript
interface ContractFormProps {
  modelValue: Partial<Contract>; // v-model 绑定的表单数据
  suppliers: Supplier[]; // 供应商列表（用于下拉选择）
  materials: Material[]; // 物料列表（用于合同明细）
}

interface ContractFormExpose {
  validate: () => Promise<void>; // 表单验证
  resetFields: () => void; // 重置表单
  getFieldsValue: () => Partial<Contract>; // 获取表单值
}
```

#### SupplierForm 供应商表单

```typescript
interface SupplierFormProps {
  modelValue: Partial<Supplier>; // v-model 绑定的表单数据
}

interface SupplierFormExpose {
  validate: () => Promise<void>;
  resetFields: () => void;
  getFieldsValue: () => Partial<Supplier>;
}
```

#### MaterialForm 物料表单

```typescript
interface MaterialFormProps {
  modelValue: Partial<Material>; // v-model 绑定的表单数据
  categories: MaterialCategory[]; // 物料品类列表（用于下拉选择）
}

interface MaterialFormExpose {
  validate: () => Promise<void>;
  resetFields: () => void;
  getFieldsValue: () => Partial<Material>;
}
```

#### PricingForm 定价表单

```typescript
interface PricingFormProps {
  modelValue: Partial<Pricing>; // v-model 绑定的表单数据
  materials: Material[]; // 物料列表
  suppliers: Supplier[]; // 供应商列表
}

interface PricingFormExpose {
  validate: () => Promise<void>;
  resetFields: () => void;
  getFieldsValue: () => Partial<Pricing>;
}
```

#### MaterialCategoryForm 物料品类表单

```typescript
interface MaterialCategoryFormProps {
  modelValue: Partial<MaterialCategory>; // v-model 绑定的表单数据
  parentCategories: MaterialCategory[]; // 父级品类列表（用于树形选择）
}

interface MaterialCategoryFormExpose {
  validate: () => Promise<void>;
  resetFields: () => void;
  getFieldsValue: () => Partial<MaterialCategory>;
}
```

## 项目结构

```
src/
├── components/         # 本地组件
│   ├── AppProvider.vue # 应用提供者（Mock 环境配置）
│   └── index.ts
├── lib/                # 库文件
│   └── scm-business-components/  # 业务组件库
│       ├── index.ts
│       ├── ContractForm.vue
│       ├── SupplierForm.vue
│       ├── MaterialForm.vue
│       ├── PricingForm.vue
│       └── MaterialCategoryForm.vue
├── hooks/              # 请求 hooks
│   ├── useAuth.ts
│   ├── useContracts.ts
│   ├── useMaterials.ts
│   ├── useMaterialCategories.ts
│   ├── usePricing.ts
│   ├── useSuppliers.ts
│   └── useRequest.ts
├── views/              # 页面视图
├── stores/             # Pinia 状态管理
│   └── auth.ts         # 认证状态（token、用户信息）
├── router/             # 路由配置
│   └── index.ts        # 路由定义 + 权限守卫
├── utils/              # 工具函数
│   ├── mock.ts         # Mock 数据层
│   ├── mockAdapter.ts  # Axios Mock 适配器
│   └── toast.ts        # 消息提示
├── tests/              # 测试文件
│   ├── helpers/        # 测试辅助工具
│   │   └── setupMock.ts      # AppProvider Mock 环境初始化
│   └── integration/    # 集成测试
│       ├── auth.test.ts      # 认证测试
│       └── business.test.ts  # 业务流程测试
└── styles/             # 全局样式
```

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 运行测试

### 测试运行步骤

1. **安装依赖**（如尚未安装）

```bash
npm install
```

2. **运行所有测试**

```bash
# 监听模式（文件变化时自动重新运行）
npm run test

# 单次执行
npm run test -- --run
```

3. **运行指定测试文件**

```bash
# 运行认证测试
npm run test -- --run src/tests/integration/auth.test.ts

# 运行业务流程测试
npm run test -- --run src/tests/integration/business.test.ts
```

4. **查看测试结果**

测试通过时输出示例：

```
✓ src/tests/integration/auth.test.ts (3 tests)
✓ src/tests/integration/business.test.ts (5 tests)

Test Files  2 passed (2)
Tests       8 passed (8)
```

### 测试覆盖内容

| 测试文件           | 测试内容                                                           |
| ------------------ | ------------------------------------------------------------------ |
| `auth.test.ts`     | 用户注册、用户登录、注册后登录                                     |
| `business.test.ts` | 供应商 CRUD、物料品类 CRUD、物料 CRUD、定价 CRUD、合同 CRUD + 导出 |

### 测试环境说明

测试使用 `AppProvider` 组件初始化 Mock 环境，确保与应用运行时行为一致。详见下方"AppProvider 使用"章节。

## 路由权限控制

系统实现了基于白名单的路由权限控制：

```typescript
// 白名单路由 - 无需登录
const WHITE_LIST = ["/login", "/register"];

// 权限控制逻辑
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();

  // 已登录访问登录页 -> 重定向首页
  // 未登录访问受保护页 -> 重定向登录页（记录原地址）
  // 其他情况 -> 正常放行
});
```

## AppProvider 使用

AppProvider 是应用的核心配置组件，用于统一管理 Mock 环境和测试数据初始化。

### 在应用中使用

```vue
<!-- App.vue -->
<template>
  <AppProvider :mock="true" :mock-delay="300">
    <a-config-provider :locale="zhCN">
      <router-view />
    </a-config-provider>
  </AppProvider>
</template>

<script setup lang="ts">
import AppProvider from "@components/AppProvider.vue";
import zhCN from "ant-design-vue/es/locale/zh_CN";
</script>
```

### Props

| 属性      | 类型    | 默认值 | 说明                  |
| --------- | ------- | ------ | --------------------- |
| mock      | boolean | true   | 是否启用 Mock 模式    |
| mockDelay | number  | 300    | Mock 请求延迟（毫秒） |

### 在测试中使用

测试中通过 `setupMockWithAppProvider` 辅助函数使用 AppProvider 组件初始化 Mock 环境，确保与应用运行时行为一致：

```typescript
import { describe, it, beforeEach, afterEach } from "vitest";
import {
  setupMockWithAppProvider,
  cleanupMockEnvironment,
  setAuthToken,
} from "../helpers/setupMock";

describe("测试套件", () => {
  beforeEach(() => {
    // 使用 AppProvider 组件初始化 mock 环境
    setupMockWithAppProvider({ mockDelay: 0 });
    // 如需认证，设置 token
    setAuthToken("mock_token");
  });

  afterEach(() => {
    cleanupMockEnvironment();
  });

  it("测试用例", async () => {
    // 测试代码
  });
});
```

### 测试辅助函数

| 函数                                | 说明                                  |
| ----------------------------------- | ------------------------------------- |
| `setupMockWithAppProvider(options)` | 使用 AppProvider 组件初始化 Mock 环境 |
| `cleanupMockEnvironment()`          | 清理 Mock 环境和 localStorage         |
| `setAuthToken(token)`               | 设置认证 Token（用于需要登录的测试）  |

### 辅助函数实现原理

`setupMockWithAppProvider` 通过挂载 AppProvider 组件来初始化 mock 环境：

```typescript
// src/tests/helpers/setupMock.ts
import { mount } from "@vue/test-utils";
import AppProvider from "@components/AppProvider.vue";

export function setupMockWithAppProvider(options: { mockDelay?: number } = {}) {
  // 挂载 AppProvider，触发其 setup 逻辑初始化 mock 配置
  appProviderWrapper = mount(TestWrapper, {
    // TestWrapper 内部使用 <AppProvider :mock="true" :mockDelay="0">
  });
}
```

这种方式与应用中使用 `<AppProvider :mock="true">` 的行为完全一致。

## 环境变量

复制 `.env.example` 为 `.env.local` 并配置：

```
VITE_API_BASE_URL=/api
VITE_MOCK_ENABLED=true
```

## Docker 构建

```bash
docker build -t frontend-admin .
docker run -p 8081:80 frontend-admin
```
