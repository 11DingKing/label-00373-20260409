<template>
  <div class="login-container">
    <div class="login-background">
      <div class="login-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
    </div>
    <div class="login-content">
      <a-card class="login-card" :bordered="false">
        <template #title>
          <div class="login-header">
            <div class="login-logo">
              <ShopOutlined />
            </div>
            <h2 class="login-title">供应链管理系统</h2>
            <p class="login-subtitle">Supply Chain Management System</p>
          </div>
        </template>
        <a-form
          :model="formData"
          :rules="rules"
          @finish="handleLogin"
          layout="vertical"
          class="login-form"
        >
          <a-form-item label="用户名" name="username">
            <a-input
              v-model:value="formData.username"
              placeholder="请输入用户名"
              size="large"
              class="input-modern"
            >
              <template #prefix>
                <UserOutlined style="color: #bfbfbf" />
              </template>
            </a-input>
          </a-form-item>
          <a-form-item label="密码" name="password">
            <a-input-password
              v-model:value="formData.password"
              placeholder="请输入密码"
              size="large"
              class="input-modern"
            >
              <template #prefix>
                <LockOutlined style="color: #bfbfbf" />
              </template>
            </a-input-password>
          </a-form-item>
          <a-form-item>
            <a-button
              type="primary"
              html-type="submit"
              :loading="loading"
              block
              size="large"
              class="btn-modern login-button"
            >
              {{ loading ? '登录中...' : '登录' }}
            </a-button>
          </a-form-item>
          <a-form-item>
            <div class="login-footer">
              <a-button type="link" @click="$router.push('/register')" class="register-link">
                还没有账号？<span>立即注册</span>
              </a-button>
            </div>
          </a-form-item>
        </a-form>
      </a-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { UserOutlined, LockOutlined, ShopOutlined } from '@ant-design/icons-vue'
import { useLogin } from '@hooks/useAuth'
import { useAuthStore } from '@stores/auth'
import { toast } from '@utils/toast'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const formData = ref({
  username: '',
  password: '',
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const { loading, execute } = useLogin({
  onSuccess: (data) => {
    authStore.setToken(data.token)
    authStore.setUser(data.user)
    toast.success('登录成功', '欢迎回来！')
    const redirect = (route.query.redirect as string) || '/'
    setTimeout(() => {
      router.push(redirect)
    }, 500)
  },
  onError: (error) => {
    toast.error('登录失败', error.response?.data?.message || '用户名或密码错误')
  },
})

const handleLogin = () => {
  execute(formData.value)
}
</script>

<style scoped>
.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 0;
}

.login-shapes {
  position: relative;
  width: 100%;
  height: 100%;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 20s infinite ease-in-out;
}

.shape-1 {
  width: 300px;
  height: 300px;
  top: -150px;
  left: -150px;
  animation-delay: 0s;
}

.shape-2 {
  width: 200px;
  height: 200px;
  bottom: -100px;
  right: -100px;
  animation-delay: 5s;
}

.shape-3 {
  width: 150px;
  height: 150px;
  top: 50%;
  right: 10%;
  animation-delay: 10s;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(30px, -30px) rotate(120deg);
  }
  66% {
    transform: translate(-20px, 20px) rotate(240deg);
  }
}

.login-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 440px;
  padding: 20px;
}

.login-card {
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
}

.login-header {
  text-align: center;
  padding: 20px 0;
}

.login-logo {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-subtitle {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
  font-weight: 400;
}

.login-form {
  margin-top: 8px;
}

.login-form :deep(.ant-form-item-label) {
  padding-bottom: 8px;
}

.login-form :deep(.ant-form-item-label > label) {
  font-weight: 500;
  color: #262626;
}

.login-button {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.login-button:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
  transform: translateY(-2px);
}

.login-footer {
  text-align: center;
}

.register-link {
  color: #8c8c8c;
  padding: 0;
}

.register-link span {
  color: #667eea;
  font-weight: 500;
  transition: color 0.3s;
}

.register-link:hover span {
  color: #764ba2;
}

.input-modern {
  border-radius: 8px;
  transition: all 0.3s ease;
}

.input-modern:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}
</style>
