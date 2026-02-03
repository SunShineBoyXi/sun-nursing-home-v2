import axios from 'axios'
import { ElMessage } from 'element-plus'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response
      if (status === 401) {
        localStorage.clear()
        window.location.href = '/login'
        ElMessage.error('登录已过期，请重新登录')
      } else {
        ElMessage.error(data.message || '请求失败')
      }
    } else {
      ElMessage.error('网络错误')
    }
    return Promise.reject(error)
  }
)

export default {
  // 认证
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  
  // 用户
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  
  // 老人信息
  getElderly: (id) => api.get(`/elderly/${id}`),
  getElderlyList: (params) => api.get('/elderly', { params }),
  createElderly: (data) => api.post('/elderly', data),
  updateElderly: (id, data) => api.put(`/elderly/${id}`, data),
  
  // 健康记录
  getHealthRecords: (elderlyId) => api.get(`/health/${elderlyId}`),
  createHealthRecord: (data) => api.post('/health', data),
  
  // 服务订单
  getOrders: (params) => api.get('/orders', { params }),
  createOrder: (data) => api.post('/orders', data),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  
  // 护工任务
  getTasks: (params) => api.get('/tasks', { params }),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),
  
  // 数据分析
  getAnalytics: (params) => api.get('/analytics', { params }),
  getHealthTrends: (elderlyId, params) => api.get(`/analytics/health/${elderlyId}`, { params }),
  getCaregiverStats: (caregiverId) => api.get(`/analytics/caregiver/${caregiverId}`),
  getFinancialReport: (params) => api.get('/analytics/financial', { params }),
  
  // 导出
  exportReport: (type, params) => api.get(`/export/${type}`, { params, responseType: 'blob' })
}
