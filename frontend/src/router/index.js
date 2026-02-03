import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  // 家属端
  {
    path: '/family',
    name: 'Family',
    component: () => import('@/layouts/FamilyLayout.vue'),
    meta: { requiresAuth: true, role: 'family' },
    children: [
      {
        path: 'dashboard',
        name: 'FamilyDashboard',
        component: () => import('@/views/family/Dashboard.vue')
      },
      {
        path: 'elderly',
        name: 'FamilyElderly',
        component: () => import('@/views/family/ElderlyInfo.vue')
      },
      {
        path: 'orders',
        name: 'FamilyOrders',
        component: () => import('@/views/family/Orders.vue')
      },
      {
        path: 'notifications',
        name: 'FamilyNotifications',
        component: () => import('@/views/family/Notifications.vue')
      }
    ]
  },
  // 老人端
  {
    path: '/elderly',
    name: 'Elderly',
    component: () => import('@/layouts/ElderlyLayout.vue'),
    meta: { requiresAuth: true, role: 'elderly' },
    children: [
      {
        path: 'dashboard',
        name: 'ElderlyDashboard',
        component: () => import('@/views/elderly/Dashboard.vue')
      },
      {
        path: 'services',
        name: 'ElderlyServices',
        component: () => import('@/views/elderly/Services.vue')
      },
      {
        path: 'health',
        name: 'ElderlyHealth',
        component: () => import('@/views/elderly/Health.vue')
      }
    ]
  },
  // 护工端
  {
    path: '/caregiver',
    name: 'Caregiver',
    component: () => import('@/layouts/CaregiverLayout.vue'),
    meta: { requiresAuth: true, role: 'caregiver' },
    children: [
      {
        path: 'dashboard',
        name: 'CaregiverDashboard',
        component: () => import('@/views/caregiver/Dashboard.vue')
      },
      {
        path: 'tasks',
        name: 'CaregiverTasks',
        component: () => import('@/views/caregiver/Tasks.vue')
      },
      {
        path: 'schedule',
        name: 'CaregiverSchedule',
        component: () => import('@/views/caregiver/Schedule.vue')
      }
    ]
  },
  // 管理员端
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/views/admin/Dashboard.vue')
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('@/views/admin/Users.vue')
      },
      {
        path: 'analytics',
        name: 'AdminAnalytics',
        component: () => import('@/views/admin/Analytics.vue')
      },
      {
        path: 'reports',
        name: 'AdminReports',
        component: () => import('@/views/admin/Reports.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.meta.role && to.meta.role !== userRole) {
    next('/login')
  } else {
    next()
  }
})

export default router
