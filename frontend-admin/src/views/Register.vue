<template>
  <div class="register-container">
    <div class="register-background">
      <div class="register-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
    </div>
    <div class="register-content">
      <a-card class="register-card" :bordered="false">
        <template #title>
          <div class="register-header">
            <div class="register-logo">
              <UserAddOutlined />
            </div>
            <h2 class="register-title">用户注册</h2>
            <p class="register-subtitle">Create Your Account</p>
          </div>
        </template>
        <a-form
          :model="formData"
          :rules="rules"
          @finish="handleRegister"
          layout="vertical"
          class="register-form"
        >
          <a-row :gutter="16">
            <a-col :span="12">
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
            </a-col>
            <a-col :span="12">
              <a-form-item label="姓名" name="name">
                <a-input
                  v-model:value="formData.name"
                  placeholder="请输入姓名"
                  size="large"
                  class="input-modern"
                >
                  <template #prefix>
                    <IdcardOutlined style="color: #bfbfbf" />
                  </template>
                </a-input>
              </a-form-item>
            </a-col>
          </a-row>
          <a-form-item label="邮箱" name="email">
            <a-input
              v-model:value="formData.email"
              placeholder="请输入邮箱"
              size="large"
              class="input-modern"
            >
              <template #prefix>
                <MailOutlined style="color: #bfbfbf" />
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
          <a-form-item label="确认密码" name="confirmPassword">
            <a-input-password
              v-model:value="formData.confirmPassword"
              placeholder="请再次输入密码"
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
              class="btn-modern register-button"
            >
              {{ loading ? '注册中...' : '立即注册' }}
            </a-button>
          </a-form-item>
          <a-form-item>
            <div class="register-footer">
              <a-button type="link" @click="$router.push('/login')" class="login-link">
                已有账号？<span>立即登录</span>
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
import { useRouter } from 'vue-router'
import {
  UserOutlined,
  LockOutlined,
  UserAddOutlined,
  IdcardOutlined,
  MailOutlined,
} from '@ant-design/icons-vue'
import { useRegister } from '@hooks/useAuth'
import { toast } from '@utils/toast'

const router = useRouter()

const formData = ref({
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
  name: '',
})

const validateConfirmPassword = (_rule: any, value: string) => {
  if (!value) {
    return Promise.reject('请再次输入密码')
  }
  if (value !== formData.value.password) {
    return Promise.reject('两次输入的密码不一致')
  }
  return Promise.resolve()
}

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  confirmPassword: [{ validator: validateConfirmPassword, trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
}

const { loading, execute } = useRegister({
  onSuccess: () => {
    toast.success('注册成功', '请使用您的账号登录')
    setTimeout(() => {
      router.push('/login')
    }, 1000)
  },
  onError: (error) => {
    toast.error('注册失败', error.response?.data?.message || '请检查输入信息')
  },
})

const handleRegister = () => {
  const { confirmPassword, ...registerData } = formData.value
  execute(registerData)
}
</script>

<style scoped>
.register-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.register-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 0;
}

.register-shapes {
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

.register-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 600px;
}

.register-card {
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
}

.register-header {
  text-align: center;
  padding: 20px 0;
}

.register-logo {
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

.register-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.register-subtitle {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
  font-weight: 400;
}

.register-form {
  margin-top: 8px;
}

.register-form :deep(.ant-form-item-label) {
  padding-bottom: 8px;
}

.register-form :deep(.ant-form-item-label > label) {
  font-weight: 500;
  color: #262626;
}

.register-button {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.register-button:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
  transform: translateY(-2px);
}

.register-footer {
  text-align: center;
}

.login-link {
  color: #8c8c8c;
  padding: 0;
}

.login-link span {
  color: #667eea;
  font-weight: 500;
  transition: color 0.3s;
}

.login-link:hover span {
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
