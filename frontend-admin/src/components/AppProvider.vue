<template>
  <slot />
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { setMockConfig, setMockData, initMockData } from '@utils/mock'

interface Props {
  mock?: boolean
  mockDelay?: number
}

const props = withDefaults(defineProps<Props>(), {
  mock: true,
  mockDelay: 300,
})

// 同步初始化 mock 配置，确保在应用渲染前完成
if (props.mock) {
  setMockConfig({
    enabled: true,
    delay: props.mockDelay,
  })
  
  // 初始化测试数据
  initMockData()
}

provide('mockEnabled', props.mock)
provide('setMockData', setMockData)
</script>
