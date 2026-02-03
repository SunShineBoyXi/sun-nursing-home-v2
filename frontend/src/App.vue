<template>
  <router-view />
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useSocketStore } from '@/stores/socket'

const userStore = useUserStore()
const socketStore = useSocketStore()

onMounted(() => {
  if (userStore.isLoggedIn) {
    socketStore.connect(userStore.token)
  }
})

onUnmounted(() => {
  socketStore.disconnect()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}
</style>
