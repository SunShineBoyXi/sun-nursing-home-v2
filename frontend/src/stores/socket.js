import { defineStore } from 'pinia'
import { ref } from 'vue'
import { io } from 'socket.io-client'
import { ElNotification } from 'element-plus'

export const useSocketStore = defineStore('socket', () => {
  const socket = ref(null)
  const connected = ref(false)
  const notifications = ref([])
  const onlineUsers = ref([])

  function connect(token) {
    if (socket.value) return

    socket.value = io('http://localhost:5000', {
      auth: { token }
    })

    socket.value.on('connect', () => {
      connected.value = true
      console.log('WebSocket connected')
    })

    socket.value.on('disconnect', () => {
      connected.value = false
      console.log('WebSocket disconnected')
    })

    // 接收通知
    socket.value.on('notification', (data) => {
      notifications.value.unshift(data)
      ElNotification({
        title: data.title,
        message: data.message,
        type: data.type || 'info',
        duration: 5000
      })
    })

    // 紧急通知
    socket.value.on('emergency', (data) => {
      notifications.value.unshift(data)
      ElNotification({
        title: '🚨 紧急通知',
        message: data.message,
        type: 'error',
        duration: 0
      })
    })

    // 订单状态更新
    socket.value.on('orderUpdate', (data) => {
      notifications.value.unshift({
        title: '订单更新',
        message: data.message,
        type: 'success',
        timestamp: new Date()
      })
      ElNotification({
        title: '订单更新',
        message: data.message,
        type: 'success'
      })
    })

    // 在线用户列表
    socket.value.on('onlineUsers', (users) => {
      onlineUsers.value = users
    })
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
      connected.value = false
    }
  }

  function sendRequest(type, data) {
    if (socket.value && connected.value) {
      socket.value.emit(type, data)
    }
  }

  function clearNotifications() {
    notifications.value = []
  }

  return {
    socket,
    connected,
    notifications,
    onlineUsers,
    connect,
    disconnect,
    sendRequest,
    clearNotifications
  }
})
