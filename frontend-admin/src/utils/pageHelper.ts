/**
 * 页面通用辅助函数
 */

export const pageHelper = {
  /**
   * 获取页面标题和描述
   */
  getPageInfo: (path: string) => {
    const pageMap: Record<string, { title: string; description: string; icon: string }> = {
      '/suppliers': {
        title: '供应商管理',
        description: '管理您的供应商信息和联系方式',
        icon: 'ShopOutlined',
      },
      '/material-categories': {
        title: '物料品类管理',
        description: '管理物料分类和层级结构',
        icon: 'AppstoreOutlined',
      },
      '/materials': {
        title: '物料管理',
        description: '管理物料信息和规格',
        icon: 'DatabaseOutlined',
      },
      '/pricing': {
        title: '定价管理',
        description: '管理物料定价和价格策略',
        icon: 'DollarOutlined',
      },
      '/contracts': {
        title: '合同管理',
        description: '管理合同信息和模板',
        icon: 'FileTextOutlined',
      },
    }
    return pageMap[path] || { title: '页面', description: '', icon: '' }
  },
}
