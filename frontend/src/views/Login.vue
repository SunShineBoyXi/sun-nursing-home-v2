<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <h1>🏥 太阳养老院管理系统 V2</h1>
          <p>现代化 · 智能化 · 人性化</p>
        </div>
      </template>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" @keyup.enter="handleLogin" />
        </el-form-item>
        
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="管理员" value="admin" />
            <el-option label="家属" value="family" />
            <el-option label="老人" value="elderly" />
            <el-option label="护工" value="caregiver" />
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleLogin" :loading="loading" style="width: 100%">
            登录
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="demo-accounts">
        <p><strong>演示账号：</strong></p>
        <p>管理员: admin / admin123</p>
        <p>家属: family1 / family123</p>
        <p>老人: elderly1 / elderly123</p>
        <p>护工: caregiver1 / care123</p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { useSocketStore } from '@/stores/socket'
import axios from 'axios'

const router = useRouter()
const userStore = useUserStore()
const socketStore = useSocketStore()

const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
  role: 'admin'
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

const handleLogin = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const response = await axios.post('/api/login', {
          username: form.username,
          password: form.password
        })
        
        if (response.data.success) {
          userStore.setToken(response.data.token)
          userStore.setUserInfo(response.data.user)
          userStore.setUserRole(response.data.user.role)
          
          socketStore.connect(response.data.token)
          
          ElMessage.success('登录成功！')
          
          // 根据角色跳转
          const roleRoutes = {
            admin: '/admin/dashboard',
            family: '/family/dashboard',
            elderly: '/elderly/dashboard',
            caregiver: '/caregiver/dashboard'
          }
          
          router.push(roleRoutes[response.data.user.role])
        }
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '登录失败')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 450px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border-radius: 16px;
}

.card-header {
  text-align: center;
}

.card-header h1 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.card-header p {
  color: #666;
  font-size: 14px;
}

.demo-accounts {
  margin-top: 20px;
  padding: 15px;
  background: #f5f7fa;
  border-radius: 8px;
  font-size: 13px;
  color: #666;
}

.demo-accounts p {
  margin: 5px 0;
}
</style>
