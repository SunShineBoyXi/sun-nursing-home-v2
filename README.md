# 太阳养老院管理系统 V2 🏥

现代化、智能化的养老院管理系统，采用 Vue3 + WebSocket 实时通知 + 数据分析。

## ✨ 主要特性

- 🎨 **现代化 UI** - Vue3 + Element Plus，响应式设计
- ⚡ **实时通知** - WebSocket 实时推送，多端同步
- 📊 **数据分析** - ECharts 可视化图表，数据洞察
- 🔐 **角色权限** - 四个端口独立管理（管理员/家属/老人/护工）
- 🚀 **高性能** - Vite 构建，快速加载

## 🏗️ 技术栈

### 前端
- Vue 3 (Composition API)
- Vite
- Element Plus
- Pinia (状态管理)
- Vue Router
- Socket.io Client
- ECharts
- Axios

### 后端
- Node.js
- Express
- Socket.io
- JWT 认证
- MySQL (可选)

## 📦 安装

```bash
# 克隆项目
git clone https://github.com/SunShineBoyXi/sun-nursing-home-v2.git
cd sun-nursing-home-v2

# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

## 🚀 运行

### 开发环境

```bash
# 启动后端服务器 (端口 5000)
cd backend
node server.js

# 启动前端开发服务器 (端口 3000)
cd frontend
npm run dev
```

访问 http://localhost:3000

### 演示账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123 |
| 家属 | family1 | family123 |
| 老人 | elderly1 | elderly123 |
| 护工 | caregiver1 | care123 |

## 📱 功能模块

### 管理员端
- 📊 数据概览仪表板
- 📈 数据分析与报表
- 👥 用户管理
- 🔔 实时通知中心

### 家属端
- 👴 老人信息查看
- 📋 订单管理
- 💬 实时沟通
- 🔔 状态通知

### 老人端
- 🏠 个人信息
- 🍽️ 服务请求
- 💊 健康记录
- 📞 紧急呼叫

### 护工端
- 📝 任务列表
- 👴 老人管理
- 📅 排班管理
- 💰 工资查询

## 🌟 核心功能

### WebSocket 实时通知
- 老人发送需求 → 护工实时收到
- 订单状态变化 → 家属实时通知
- 紧急情况 → 多端同时推送
- 在线状态显示

### 数据分析
- 老人健康趋势图表
- 护工工作量统计
- 收入/支出报表
- 入住率分析

## 🚢 部署

### Vercel 部署（前端）

```bash
cd frontend
npm run build
vercel --prod
```

### 后端部署

可以部署到任何 Node.js 托管平台（Heroku, Railway, Render 等）

## 📝 开发计划

- [ ] 完善其他三个端口的页面
- [ ] 集成真实数据库
- [ ] 添加更多数据分析图表
- [ ] 移动端 App (uniapp)
- [ ] 微信小程序版本
- [ ] AI 健康预警系统

## 👨‍💻 作者

**Sun** - [GitHub](https://github.com/SunShineBoyXi)

## 📄 许可证

MIT License

---

⚡ 由 Athena AI 助手协助开发
