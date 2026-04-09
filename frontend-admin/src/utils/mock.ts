/**
 * Mock 数据工具
 * 用于测试环境模拟 API 响应
 */

export interface MockConfig {
  enabled: boolean
  delay?: number
}

let mockEnabled = false
let mockDelay = 300

export function setMockConfig(config: MockConfig) {
  mockEnabled = config.enabled
  mockDelay = config.delay || 300
  
  // 启用 mock 时自动初始化测试数据
  if (config.enabled) {
    initMockData()
  }
}

export function isMockEnabled() {
  return mockEnabled
}

export function getMockDelay() {
  return mockDelay
}

// Mock 数据存储
const mockData: Record<string, any> = {
  users: [],
  suppliers: [],
  materialCategories: [],
  materials: [],
  pricing: [],
  contracts: [],
}

export function getMockData(key: string) {
  return mockData[key] || []
}

export function setMockData(key: string, data: any) {
  mockData[key] = data
}

export function clearMockData() {
  Object.keys(mockData).forEach((key) => {
    mockData[key] = []
  })
}

// 模拟延迟
export function mockDelayPromise<T>(data: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), mockDelay)
  })
}

/**
 * 初始化测试数据
 */
export function initMockData() {
  // 检查是否已初始化
  if (mockData.suppliers.length > 0) return

  const now = new Date().toISOString()

  // 供应商数据
  mockData.suppliers = [
    {
      id: 'sup_001',
      name: '华为技术有限公司',
      code: 'SUP001',
      contact: '张经理',
      phone: '13800138001',
      email: 'zhang@huawei.com',
      address: '深圳市龙岗区坂田华为基地',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sup_002',
      name: '腾讯科技',
      code: 'SUP002',
      contact: '李经理',
      phone: '13800138002',
      email: 'li@tencent.com',
      address: '深圳市南山区腾讯大厦',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sup_003',
      name: '阿里巴巴集团',
      code: 'SUP003',
      contact: '王经理',
      phone: '13800138003',
      email: 'wang@alibaba.com',
      address: '杭州市余杭区阿里巴巴西溪园区',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sup_004',
      name: '京东物流',
      code: 'SUP004',
      contact: '赵经理',
      phone: '13800138004',
      email: 'zhao@jd.com',
      address: '北京市亦庄经济开发区',
      status: 'inactive',
      createdAt: now,
      updatedAt: now,
    },
  ]

  // 物料品类数据
  mockData.materialCategories = [
    {
      id: 'cat_001',
      name: '电子元器件',
      code: 'CAT001',
      parentId: null,
      description: '各类电子元器件',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat_002',
      name: '机械配件',
      code: 'CAT002',
      parentId: null,
      description: '机械设备配件',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat_003',
      name: '芯片',
      code: 'CAT003',
      parentId: 'cat_001',
      description: '集成电路芯片',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat_004',
      name: '电容电阻',
      code: 'CAT004',
      parentId: 'cat_001',
      description: '电容电阻等被动元件',
      createdAt: now,
      updatedAt: now,
    },
  ]

  // 物料数据
  mockData.materials = [
    {
      id: 'mat_001',
      name: 'CPU处理器',
      code: 'MAT001',
      categoryId: 'cat_003',
      categoryName: '芯片',
      unit: '个',
      specification: 'Intel Core i7-12700K',
      description: '第12代酷睿处理器',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'mat_002',
      name: '内存条',
      code: 'MAT002',
      categoryId: 'cat_001',
      categoryName: '电子元器件',
      unit: '条',
      specification: 'DDR4 16GB 3200MHz',
      description: '高速内存条',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'mat_003',
      name: '轴承',
      code: 'MAT003',
      categoryId: 'cat_002',
      categoryName: '机械配件',
      unit: '个',
      specification: '6205-2RS',
      description: '深沟球轴承',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'mat_004',
      name: '电容',
      code: 'MAT004',
      categoryId: 'cat_004',
      categoryName: '电容电阻',
      unit: '个',
      specification: '100uF 25V',
      description: '铝电解电容',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'mat_005',
      name: 'GPU显卡',
      code: 'MAT005',
      categoryId: 'cat_003',
      categoryName: '芯片',
      unit: '个',
      specification: 'NVIDIA RTX 4090',
      description: '高性能显卡',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
  ]

  // 定价数据
  mockData.pricing = [
    {
      id: 'price_001',
      materialId: 'mat_001',
      materialName: 'CPU处理器',
      supplierId: 'sup_001',
      supplierName: '华为技术有限公司',
      price: 2500.00,
      currency: 'CNY',
      effectiveDate: '2024-01-01',
      expiryDate: '2024-12-31',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'price_002',
      materialId: 'mat_002',
      materialName: '内存条',
      supplierId: 'sup_002',
      supplierName: '腾讯科技',
      price: 450.00,
      currency: 'CNY',
      effectiveDate: '2024-01-01',
      expiryDate: '2024-12-31',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'price_003',
      materialId: 'mat_003',
      materialName: '轴承',
      supplierId: 'sup_003',
      supplierName: '阿里巴巴集团',
      price: 35.00,
      currency: 'CNY',
      effectiveDate: '2024-01-01',
      expiryDate: null,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'price_004',
      materialId: 'mat_005',
      materialName: 'GPU显卡',
      supplierId: 'sup_001',
      supplierName: '华为技术有限公司',
      price: 12999.00,
      currency: 'CNY',
      effectiveDate: '2024-01-01',
      expiryDate: '2024-12-31',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    },
  ]

  // 合同数据
  mockData.contracts = [
    {
      id: 'con_001',
      contractNo: 'CON-2024-001',
      title: '2024年度芯片采购合同',
      supplierId: 'sup_001',
      supplierName: '华为技术有限公司',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      amount: 125000.00,
      currency: 'CNY',
      status: 'active',
      items: [
        {
          id: 'item_001',
          materialId: 'mat_001',
          materialName: 'CPU处理器',
          quantity: 50,
          unit: '个',
          unitPrice: 2500.00,
          totalPrice: 125000.00,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'con_002',
      contractNo: 'CON-2024-002',
      title: '内存条批量采购合同',
      supplierId: 'sup_002',
      supplierName: '腾讯科技',
      startDate: '2024-02-01',
      endDate: '2024-08-31',
      amount: 45000.00,
      currency: 'CNY',
      status: 'active',
      items: [
        {
          id: 'item_002',
          materialId: 'mat_002',
          materialName: '内存条',
          quantity: 100,
          unit: '条',
          unitPrice: 450.00,
          totalPrice: 45000.00,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'con_003',
      contractNo: 'CON-2024-003',
      title: '机械配件年度框架协议',
      supplierId: 'sup_003',
      supplierName: '阿里巴巴集团',
      startDate: '2024-01-01',
      endDate: '2025-12-31',
      amount: 35000.00,
      currency: 'CNY',
      status: 'active',
      items: [
        {
          id: 'item_003',
          materialId: 'mat_003',
          materialName: '轴承',
          quantity: 1000,
          unit: '个',
          unitPrice: 35.00,
          totalPrice: 35000.00,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'con_004',
      contractNo: 'CON-2023-010',
      title: '2023年电子元件采购合同',
      supplierId: 'sup_004',
      supplierName: '京东物流',
      startDate: '2023-01-01',
      endDate: '2023-12-31',
      amount: 80000.00,
      currency: 'CNY',
      status: 'expired',
      items: [
        {
          id: 'item_004',
          materialId: 'mat_004',
          materialName: '电容',
          quantity: 10000,
          unit: '个',
          unitPrice: 8.00,
          totalPrice: 80000.00,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
  ]

  // 用户数据
  mockData.users = [
    {
      id: 'user_001',
      username: 'admin',
      email: 'admin@example.com',
      name: '系统管理员',
      createdAt: now,
    },
    {
      id: 'user_002',
      username: 'test',
      email: 'test@example.com',
      name: '测试用户',
      createdAt: now,
    },
  ]

  console.log('✅ Mock 测试数据已初始化')
}
