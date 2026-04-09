import { notification } from 'ant-design-vue'
import type { NotificationArgsProps } from 'ant-design-vue'

/**
 * 美观的 Toast 通知工具
 */
export const toast = {
  /**
   * 成功提示
   */
  success: (message: string, description?: string, duration = 3) => {
    notification.success({
      message,
      description,
      duration,
      placement: 'topRight',
      style: {
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
    })
  },

  /**
   * 错误提示
   */
  error: (message: string, description?: string, duration = 4) => {
    notification.error({
      message,
      description,
      duration,
      placement: 'topRight',
      style: {
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
    })
  },

  /**
   * 警告提示
   */
  warning: (message: string, description?: string, duration = 3) => {
    notification.warning({
      message,
      description,
      duration,
      placement: 'topRight',
      style: {
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
    })
  },

  /**
   * 信息提示
   */
  info: (message: string, description?: string, duration = 3) => {
    notification.info({
      message,
      description,
      duration,
      placement: 'topRight',
      style: {
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
    })
  },
}
