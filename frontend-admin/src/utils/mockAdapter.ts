import { isMockEnabled, getMockDelay, getMockData, setMockData, mockDelayPromise } from './mock'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

// Mock 数据生成器
let idCounter = 1

function generateId() {
  return `mock_${Date.now()}_${idCounter++}`
}

function createMockResponse<T>(data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {} as AxiosRequestConfig,
  }
}

// Mock API 实现
export async function mockRequest<T>(
  config: AxiosRequestConfig
): Promise<AxiosResponse<T>> {
  if (!isMockEnabled()) {
    throw new Error('Mock is not enabled')
  }

  const { method, url, data, params } = config
  const path = url?.replace(/^\/api/, '') || ''

  // 登录
  if (path === '/auth/login' && method === 'post') {
    const { username, password } = JSON.parse(data || '{}')
    if (username && password) {
      const user = {
        id: generateId(),
        username,
        email: `${username}@example.com`,
        name: username,
      }
      const token = `mock_token_${Date.now()}`
      return mockDelayPromise(
        createMockResponse({
          token,
          user,
        } as T)
      )
    }
    throw { response: { status: 401, data: { message: '用户名或密码错误' } } }
  }

  // 注册
  if (path === '/auth/register' && method === 'post') {
    const userData = JSON.parse(data || '{}')
    const user = {
      id: generateId(),
      ...userData,
    }
    const users = getMockData('users')
    users.push(user)
    setMockData('users', users)
    return mockDelayPromise(createMockResponse(user as T))
  }

  // 获取当前用户
  if (path === '/auth/me' && method === 'get') {
    const token = config.headers?.Authorization?.replace('Bearer ', '')
    if (token) {
      const users = getMockData('users')
      const user = users[0] || {
        id: generateId(),
        username: 'testuser',
        email: 'test@example.com',
        name: '测试用户',
      }
      return mockDelayPromise(createMockResponse(user as T))
    }
    throw { response: { status: 401 } }
  }

  // 供应商
  if (path === '/suppliers' && method === 'get') {
    const list = getMockData('suppliers')
    const page = Number(params?.page) || 1
    const pageSize = Number(params?.pageSize) || 10
    const keyword = params?.keyword
    let filtered = list

    if (keyword) {
      filtered = list.filter(
        (s: any) =>
          s.name?.includes(keyword) ||
          s.code?.includes(keyword) ||
          s.contact?.includes(keyword)
      )
    }

    return mockDelayPromise(
      createMockResponse({
        list: filtered.slice((page - 1) * pageSize, page * pageSize),
        total: filtered.length,
        page,
        pageSize,
      } as T)
    )
  }

  if (path === '/suppliers' && method === 'post') {
    const supplierData = JSON.parse(data || '{}')
    const supplier = {
      id: generateId(),
      ...supplierData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const suppliers = getMockData('suppliers')
    suppliers.push(supplier)
    setMockData('suppliers', suppliers)
    return mockDelayPromise(createMockResponse(supplier as T))
  }

  if (path.startsWith('/suppliers/') && method === 'put') {
    const id = path.split('/')[2]
    const supplierData = JSON.parse(data || '{}')
    const suppliers = getMockData('suppliers')
    const index = suppliers.findIndex((s: any) => s.id === id)
    if (index >= 0) {
      suppliers[index] = {
        ...suppliers[index],
        ...supplierData,
        updatedAt: new Date().toISOString(),
      }
      setMockData('suppliers', suppliers)
      return mockDelayPromise(createMockResponse(suppliers[index] as T))
    }
    throw { response: { status: 404 } }
  }

  if (path.startsWith('/suppliers/') && method === 'delete') {
    const id = path.split('/')[2]
    const suppliers = getMockData('suppliers')
    const filtered = suppliers.filter((s: any) => s.id !== id)
    setMockData('suppliers', filtered)
    return mockDelayPromise(createMockResponse({} as T))
  }

  // 物料品类
  if (path === '/material-categories' && method === 'get') {
    const list = getMockData('materialCategories')
    const page = Number(params?.page) || 1
    const pageSize = Number(params?.pageSize) || 10
    return mockDelayPromise(
      createMockResponse({
        list: list.slice((page - 1) * pageSize, page * pageSize),
        total: list.length,
        page,
        pageSize,
      } as T)
    )
  }

  if (path === '/material-categories' && method === 'post') {
    const categoryData = JSON.parse(data || '{}')
    const category = {
      id: generateId(),
      ...categoryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const categories = getMockData('materialCategories')
    categories.push(category)
    setMockData('materialCategories', categories)
    return mockDelayPromise(createMockResponse(category as T))
  }

  if (path.startsWith('/material-categories/') && method === 'put') {
    const id = path.split('/')[2]
    const categoryData = JSON.parse(data || '{}')
    const categories = getMockData('materialCategories')
    const index = categories.findIndex((c: any) => c.id === id)
    if (index >= 0) {
      categories[index] = {
        ...categories[index],
        ...categoryData,
        updatedAt: new Date().toISOString(),
      }
      setMockData('materialCategories', categories)
      return mockDelayPromise(createMockResponse(categories[index] as T))
    }
    throw { response: { status: 404 } }
  }

  if (path.startsWith('/material-categories/') && method === 'delete') {
    const id = path.split('/')[2]
    const categories = getMockData('materialCategories')
    const filtered = categories.filter((c: any) => c.id !== id)
    setMockData('materialCategories', filtered)
    return mockDelayPromise(createMockResponse({} as T))
  }

  // 物料
  if (path === '/materials' && method === 'get') {
    const list = getMockData('materials')
    const page = Number(params?.page) || 1
    const pageSize = Number(params?.pageSize) || 10
    return mockDelayPromise(
      createMockResponse({
        list: list.slice((page - 1) * pageSize, page * pageSize),
        total: list.length,
        page,
        pageSize,
      } as T)
    )
  }

  if (path === '/materials' && method === 'post') {
    const materialData = JSON.parse(data || '{}')
    const categories = getMockData('materialCategories')
    const category = categories.find((c: any) => c.id === materialData.categoryId)
    const material = {
      id: generateId(),
      ...materialData,
      categoryName: category?.name || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const materials = getMockData('materials')
    materials.push(material)
    setMockData('materials', materials)
    return mockDelayPromise(createMockResponse(material as T))
  }

  if (path.startsWith('/materials/') && method === 'put') {
    const id = path.split('/')[2]
    const materialData = JSON.parse(data || '{}')
    const materials = getMockData('materials')
    const index = materials.findIndex((m: any) => m.id === id)
    if (index >= 0) {
      const categories = getMockData('materialCategories')
      const category = categories.find((c: any) => c.id === materialData.categoryId)
      materials[index] = {
        ...materials[index],
        ...materialData,
        categoryName: category?.name || materials[index].categoryName,
        updatedAt: new Date().toISOString(),
      }
      setMockData('materials', materials)
      return mockDelayPromise(createMockResponse(materials[index] as T))
    }
    throw { response: { status: 404 } }
  }

  if (path.startsWith('/materials/') && method === 'delete') {
    const id = path.split('/')[2]
    const materials = getMockData('materials')
    const filtered = materials.filter((m: any) => m.id !== id)
    setMockData('materials', filtered)
    return mockDelayPromise(createMockResponse({} as T))
  }

  // 定价
  if (path === '/pricing' && method === 'get') {
    const list = getMockData('pricing')
    const page = Number(params?.page) || 1
    const pageSize = Number(params?.pageSize) || 10
    return mockDelayPromise(
      createMockResponse({
        list: list.slice((page - 1) * pageSize, page * pageSize),
        total: list.length,
        page,
        pageSize,
      } as T)
    )
  }

  if (path === '/pricing' && method === 'post') {
    const pricingData = JSON.parse(data || '{}')
    const materials = getMockData('materials')
    const suppliers = getMockData('suppliers')
    const material = materials.find((m: any) => m.id === pricingData.materialId)
    const supplier = suppliers.find((s: any) => s.id === pricingData.supplierId)
    const pricing = {
      id: generateId(),
      ...pricingData,
      materialName: material?.name || '',
      supplierName: supplier?.name || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const pricings = getMockData('pricing')
    pricings.push(pricing)
    setMockData('pricing', pricings)
    return mockDelayPromise(createMockResponse(pricing as T))
  }

  if (path.startsWith('/pricing/') && method === 'put') {
    const id = path.split('/')[2]
    const pricingData = JSON.parse(data || '{}')
    const pricings = getMockData('pricing')
    const index = pricings.findIndex((p: any) => p.id === id)
    if (index >= 0) {
      pricings[index] = {
        ...pricings[index],
        ...pricingData,
        updatedAt: new Date().toISOString(),
      }
      setMockData('pricing', pricings)
      return mockDelayPromise(createMockResponse(pricings[index] as T))
    }
    throw { response: { status: 404 } }
  }

  if (path.startsWith('/pricing/') && method === 'delete') {
    const id = path.split('/')[2]
    const pricings = getMockData('pricing')
    const filtered = pricings.filter((p: any) => p.id !== id)
    setMockData('pricing', filtered)
    return mockDelayPromise(createMockResponse({} as T))
  }

  // 合同
  if (path === '/contracts' && method === 'get') {
    const list = getMockData('contracts')
    const page = Number(params?.page) || 1
    const pageSize = Number(params?.pageSize) || 10
    return mockDelayPromise(
      createMockResponse({
        list: list.slice((page - 1) * pageSize, page * pageSize),
        total: list.length,
        page,
        pageSize,
      } as T)
    )
  }

  if (path === '/contracts' && method === 'post') {
    const contractData = JSON.parse(data || '{}')
    const suppliers = getMockData('suppliers')
    const supplier = suppliers.find((s: any) => s.id === contractData.supplierId)
    const contract = {
      id: generateId(),
      ...contractData,
      supplierName: supplier?.name || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const contracts = getMockData('contracts')
    contracts.push(contract)
    setMockData('contracts', contracts)
    return mockDelayPromise(createMockResponse(contract as T))
  }

  if (path.startsWith('/contracts/') && method === 'put') {
    const id = path.split('/')[2]
    const contractData = JSON.parse(data || '{}')
    const contracts = getMockData('contracts')
    const index = contracts.findIndex((c: any) => c.id === id)
    if (index >= 0) {
      contracts[index] = {
        ...contracts[index],
        ...contractData,
        updatedAt: new Date().toISOString(),
      }
      setMockData('contracts', contracts)
      return mockDelayPromise(createMockResponse(contracts[index] as T))
    }
    throw { response: { status: 404 } }
  }

  if (path.startsWith('/contracts/') && method === 'delete') {
    const id = path.split('/')[2]
    const contracts = getMockData('contracts')
    const filtered = contracts.filter((c: any) => c.id !== id)
    setMockData('contracts', filtered)
    return mockDelayPromise(createMockResponse({} as T))
  }

  if (path.includes('/contracts/') && path.includes('/export') && method === 'get') {
    const parts = path.split('/')
    const idIndex = parts.findIndex((p) => p && p !== 'contracts' && p !== 'export')
    const id = idIndex >= 0 ? parts[idIndex] : null
    if (id) {
      const contracts = getMockData('contracts')
      const contract = contracts.find((c: any) => c.id === id)
      if (contract) {
        // 生成合同明细表格行
        const itemRows = contract.items?.length > 0
          ? contract.items.map((item: any, index: number) => `
                <tr>
                  <td style="border: 1px solid #000; padding: 8px; text-align: center;">${index + 1}</td>
                  <td style="border: 1px solid #000; padding: 8px;">${item.materialName || '-'}</td>
                  <td style="border: 1px solid #000; padding: 8px; text-align: center;">${item.quantity || 0}</td>
                  <td style="border: 1px solid #000; padding: 8px; text-align: center;">${item.unit || '-'}</td>
                  <td style="border: 1px solid #000; padding: 8px; text-align: right;">${(item.unitPrice || 0).toFixed(2)}</td>
                  <td style="border: 1px solid #000; padding: 8px; text-align: right;">${(item.totalPrice || 0).toFixed(2)}</td>
                </tr>`).join('')
          : `<tr><td colspan="6" style="border: 1px solid #000; padding: 20px; text-align: center; color: #999;">暂无明细</td></tr>`

        const statusText = contract.status === 'draft' ? '草稿' : contract.status === 'active' ? '生效中' : contract.status === 'expired' ? '已过期' : '已终止'
        const currencyText = contract.currency === 'CNY' ? '人民币' : contract.currency === 'USD' ? '美元' : '欧元'

        // 生成 Word 文档 HTML 格式
        const docContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: SimSun, serif; font-size: 14px; line-height: 1.8; padding: 40px; }
    .title { text-align: center; font-size: 24px; font-weight: bold; margin-bottom: 30px; letter-spacing: 4px; }
    .contract-no { text-align: right; margin-bottom: 20px; color: #666; }
    .section { margin: 20px 0; }
    .section-title { font-weight: bold; font-size: 16px; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 15px; }
    .info-row { display: flex; margin: 10px 0; }
    .info-label { width: 100px; color: #666; }
    .info-value { flex: 1; }
    table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    th { background: #f5f5f5; border: 1px solid #000; padding: 10px; font-weight: bold; }
    .total-row { background: #fafafa; font-weight: bold; }
    .signature { margin-top: 60px; }
    .signature-row { display: flex; justify-content: space-between; margin-top: 40px; }
    .signature-block { width: 45%; }
    .signature-line { border-bottom: 1px solid #333; height: 30px; margin: 10px 0; }
    .footer { margin-top: 60px; text-align: center; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="title">采 购 合 同</div>
  
  <div class="contract-no">合同编号：${contract.contractNo || '-'}</div>
  
  <div class="section">
    <div class="section-title">一、合同基本信息</div>
    <table>
      <tr>
        <td style="border: 1px solid #000; padding: 10px; width: 120px; background: #f9f9f9;">合同标题</td>
        <td style="border: 1px solid #000; padding: 10px;">${contract.title || '-'}</td>
        <td style="border: 1px solid #000; padding: 10px; width: 120px; background: #f9f9f9;">合同状态</td>
        <td style="border: 1px solid #000; padding: 10px;">${statusText}</td>
      </tr>
      <tr>
        <td style="border: 1px solid #000; padding: 10px; background: #f9f9f9;">供应商</td>
        <td style="border: 1px solid #000; padding: 10px;">${contract.supplierName || '-'}</td>
        <td style="border: 1px solid #000; padding: 10px; background: #f9f9f9;">货币类型</td>
        <td style="border: 1px solid #000; padding: 10px;">${currencyText} (${contract.currency || 'CNY'})</td>
      </tr>
      <tr>
        <td style="border: 1px solid #000; padding: 10px; background: #f9f9f9;">生效日期</td>
        <td style="border: 1px solid #000; padding: 10px;">${contract.startDate || '-'}</td>
        <td style="border: 1px solid #000; padding: 10px; background: #f9f9f9;">终止日期</td>
        <td style="border: 1px solid #000; padding: 10px;">${contract.endDate || '-'}</td>
      </tr>
    </table>
  </div>

  <div class="section">
    <div class="section-title">二、合同明细</div>
    <table>
      <thead>
        <tr>
          <th style="width: 50px;">序号</th>
          <th>物料名称</th>
          <th style="width: 80px;">数量</th>
          <th style="width: 60px;">单位</th>
          <th style="width: 100px;">单价</th>
          <th style="width: 100px;">金额</th>
        </tr>
      </thead>
      <tbody>
        ${itemRows}
        <tr class="total-row">
          <td colspan="5" style="border: 1px solid #000; padding: 10px; text-align: right;">合计金额：</td>
          <td style="border: 1px solid #000; padding: 10px; text-align: right; color: #c00;">${contract.currency || 'CNY'} ${(contract.amount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">三、合同条款</div>
    <p>1. 供应商应按照合同约定的时间、地点、数量、质量交付货物。</p>
    <p>2. 采购方应按照合同约定的付款方式和时间支付货款。</p>
    <p>3. 如遇不可抗力因素，双方应及时协商解决。</p>
    <p>4. 本合同一式两份，双方各执一份，具有同等法律效力。</p>
  </div>

  <div class="signature">
    <div class="section-title">四、签章</div>
    <div class="signature-row">
      <div class="signature-block">
        <p><strong>甲方（供应商）：</strong>${contract.supplierName || '_____________'}</p>
        <p>授权代表签字：<span class="signature-line" style="display: inline-block; width: 150px;"></span></p>
        <p>日期：<span class="signature-line" style="display: inline-block; width: 150px;"></span></p>
        <p>盖章：</p>
      </div>
      <div class="signature-block">
        <p><strong>乙方（采购方）：</strong>_____________</p>
        <p>授权代表签字：<span class="signature-line" style="display: inline-block; width: 150px;"></span></p>
        <p>日期：<span class="signature-line" style="display: inline-block; width: 150px;"></span></p>
        <p>盖章：</p>
      </div>
    </div>
  </div>

  <div class="footer">
    <p>— 本合同模板由供应链管理系统自动生成 —</p>
  </div>
</body>
</html>`

        const blob = new Blob([docContent], { type: 'application/msword' })
        return mockDelayPromise(createMockResponse(blob as T))
      }
    }
    throw { response: { status: 404 } }
  }

  throw { response: { status: 404, data: { message: 'Not found' } } }
}
