const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

app.use(cors());
app.use(express.json());

// 模拟数据库
const users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: '管理员' },
  { id: 2, username: 'family1', password: 'family123', role: 'family', name: '张三家属' },
  { id: 3, username: 'elderly1', password: 'elderly123', role: 'elderly', name: '李奶奶' },
  { id: 4, username: 'caregiver1', password: 'care123', role: 'caregiver', name: '王护工' }
];

const elderlyData = [
  { id: 1, name: '李奶奶', age: 78, room: '101', health: '良好', familyId: 2 }
];

const notifications = [];
const onlineUsers = new Map();

// API 路由
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, role: user.role }
    });
  } else {
    res.status(401).json({ success: false, message: '用户名或密码错误' });
  }
});

app.get('/api/elderly', (req, res) => {
  res.json({ success: true, data: elderlyData });
});

app.get('/api/analytics', (req, res) => {
  res.json({
    success: true,
    data: {
      totalElderly: 45,
      totalCaregivers: 12,
      occupancyRate: 85,
      monthlyRevenue: 125000,
      healthTrend: [
        { month: '1月', good: 35, fair: 8, poor: 2 },
        { month: '2月', good: 38, fair: 6, poor: 1 }
      ]
    }
  });
});

// WebSocket 连接
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('authenticate', (token) => {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      socket.userId = decoded.id;
      socket.userRole = decoded.role;
      onlineUsers.set(socket.id, { userId: decoded.id, role: decoded.role });
      
      io.emit('onlineUsers', Array.from(onlineUsers.values()));
      
      socket.emit('notification', {
        title: '连接成功',
        message: '实时通知已启用',
        type: 'success',
        timestamp: new Date()
      });
    } catch (error) {
      socket.emit('error', { message: '认证失败' });
    }
  });

  socket.on('sendRequest', (data) => {
    // 广播给护工
    io.emit('notification', {
      title: '新需求',
      message: data.message,
      type: 'info',
      timestamp: new Date()
    });
  });

  socket.on('disconnect', () => {
    onlineUsers.delete(socket.id);
    io.emit('onlineUsers', Array.from(onlineUsers.values()));
    console.log('Client disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
