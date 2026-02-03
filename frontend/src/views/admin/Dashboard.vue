<template>
  <div class="dashboard">
    <h1>数据概览</h1>
    
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#409EFF"><User /></el-icon>
            <div>
              <div class="stat-value">{{ stats.totalElderly }}</div>
              <div class="stat-label">在住老人</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#67C23A"><UserFilled /></el-icon>
            <div>
              <div class="stat-value">{{ stats.totalCaregivers }}</div>
              <div class="stat-label">护工人数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#E6A23C"><TrendCharts /></el-icon>
            <div>
              <div class="stat-value">{{ stats.occupancyRate }}%</div>
              <div class="stat-label">入住率</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#F56C6C"><Money /></el-icon>
            <div>
              <div class="stat-value">¥{{ (stats.monthlyRevenue / 10000).toFixed(1) }}万</div>
              <div class="stat-label">本月收入</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>健康状况趋势</span>
            </div>
          </template>
          <div ref="healthChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>实时通知</span>
              <el-badge :value="socketStore.notifications.length" />
            </div>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in socketStore.notifications.slice(0, 5)"
              :key="index"
              :timestamp="new Date(item.timestamp).toLocaleString()"
              :type="item.type"
            >
              {{ item.message }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { User, UserFilled, TrendCharts, Money } from '@element-plus/icons-vue'
import { useSocketStore } from '@/stores/socket'
import * as echarts from 'echarts'
import axios from 'axios'

const socketStore = useSocketStore()
const healthChart = ref(null)

const stats = ref({
  totalElderly: 0,
  totalCaregivers: 0,
  occupancyRate: 0,
  monthlyRevenue: 0,
  healthTrend: []
})

onMounted(async () => {
  try {
    const response = await axios.get('/api/analytics')
    if (response.data.success) {
      stats.value = response.data.data
      initChart()
    }
  } catch (error) {
    console.error('Failed to load analytics:', error)
  }
})

const initChart = () => {
  if (!healthChart.value) return
  
  const chart = echarts.init(healthChart.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['良好', '一般', '较差']
    },
    xAxis: {
      type: 'category',
      data: stats.value.healthTrend.map(item => item.month)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '良好',
        type: 'line',
        data: stats.value.healthTrend.map(item => item.good),
        smooth: true,
        itemStyle: { color: '#67C23A' }
      },
      {
        name: '一般',
        type: 'line',
        data: stats.value.healthTrend.map(item => item.fair),
        smooth: true,
        itemStyle: { color: '#E6A23C' }
      },
      {
        name: '较差',
        type: 'line',
        data: stats.value.healthTrend.map(item => item.poor),
        smooth: true,
        itemStyle: { color: '#F56C6C' }
      }
    ]
  }
  
  chart.setOption(option)
}
</script>

<style scoped>
.dashboard h1 {
  font-size: 24px;
  color: #333;
}

.stat-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  font-size: 40px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
