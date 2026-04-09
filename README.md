# 供应链管理系统 (Supply Chain Management System)

## How to Run

```bash
# 使用 Docker Compose 启动所有服务
docker-compose up --build -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## Services

| 服务           | 端口 | 描述         |
| -------------- | ---- | ------------ |
| frontend-admin | 8081 | 管理后台前端 |

访问地址：

- 管理后台：http://localhost:8081

## 测试账号

| 角色     | 用户名 | 密码     |
| -------- | ------ | -------- |
| 管理员   | admin  | admin123 |
| 测试用户 | test   | test123  |

> 注：当前版本使用 Mock 数据模式，输入任意用户名和密码即可登录。系统启动时会自动初始化测试数据。

## 题目内容

供应链管理系统，包含以下功能模块：

- 用户认证（登录/注册）
- 仪表盘数据展示
- 供应商管理（CRUD）
- 物料品类管理（CRUD）
- 物料管理（CRUD）
- 定价管理（CRUD）
- 合同管理（CRUD + 页面级/行级导出按钮）

---

## 项目结构

```
├── frontend-admin/     # 管理后台前端
│   ├── src/
│   │   ├── components/ # 业务组件（AppProvider、表单组件等）
│   │   ├── hooks/      # 请求 hooks（useAuth、useSuppliers 等）
│   │   ├── views/      # 页面视图
│   │   ├── stores/     # Pinia 状态管理
│   │   ├── utils/      # 工具函数（mock、toast 等）
│   │   ├── router/     # 路由配置（含权限控制）
│   │   └── styles/     # 全局样式
│   ├── Dockerfile      # Docker 构建文件
│   └── README.md       # 前端项目说明
├── docker-compose.yml  # Docker Compose 配置
├── .gitignore          # Git 忽略文件
└── README.md           # 项目说明（本文件）
```

## 技术栈

### 前端 (frontend-admin)

- Vue 3 + TypeScript + Composition API
- Ant Design Vue 4.x
- Vite
- Vue Router（含路由守卫权限控制）
- Pinia

### 架构特点

- **AppProvider 组件**：统一管理 Mock 环境配置和测试数据初始化
- **Hooks 封装**：所有 API 请求通过 hooks 统一管理
- **路由权限控制**：基于白名单的路由守卫，自动重定向未登录用户
- **Mock 数据**：内置完整的 Mock 数据层，支持离线开发和测试
- **集成测试**：包含用户认证和全业务流程的集成测试

## 路由权限控制

系统实现了完整的路由权限控制：

1. **白名单机制**：`/login`、`/register` 无需登录即可访问
2. **登录拦截**：未登录用户访问受保护页面自动跳转到登录页
3. **登录后重定向**：登录成功后自动跳转到原目标页面
4. **已登录保护**：已登录用户访问登录页自动跳转到首页

## 开发说明

### 前端开发

```bash
cd frontend-admin
npm install
npm run dev
```

### 运行测试

```bash
cd frontend-admin

# 运行所有测试
npm run test

# 运行测试（单次执行，不监听）
npm run test -- --run

# 运行特定测试文件
npm run test -- --run src/tests/integration/auth.test.ts
npm run test -- --run src/tests/integration/business.test.ts
```

### 构建镜像

```bash
# 构建所有服务
docker-compose build

# 构建单个服务
docker-compose build frontend-admin
```

## AppProvider 使用示例

AppProvider 是应用的核心配置组件，用于统一管理 Mock 环境：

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

```typescript
import { setMockConfig, clearMockData } from "@utils/mock";

beforeEach(() => {
  // 设置 mock 环境（等同于 AppProvider mock=true）
  setMockConfig({ enabled: true, delay: 0 });
  clearMockData();
});
```

## 预置测试数据

系统启动时自动初始化以下测试数据：

- **供应商**：华为技术有限公司、腾讯科技、阿里巴巴集团、京东物流
- **物料品类**：电子元器件、机械配件、芯片、电容电阻
- **物料**：CPU处理器、内存条、轴承、电容、GPU显卡
- **定价记录**：4 条定价数据
- **合同**：4 份合同（含已过期合同）

## 许可证

MIT License
