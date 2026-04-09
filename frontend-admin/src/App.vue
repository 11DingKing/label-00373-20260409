<template>
  <AppProvider :mock="true" :mock-delay="300">
    <a-config-provider :locale="zhCN">
      <router-view />
    </a-config-provider>
  </AppProvider>
</template>

<script setup lang="ts">
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import AppProvider from '@components/AppProvider.vue'

dayjs.locale('zh-cn')
</script>
