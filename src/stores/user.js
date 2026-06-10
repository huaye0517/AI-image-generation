import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 模拟用户数据（前端 mock，无后端）
const MOCK_USERS = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    avatar: 'A',
    displayName: '管理员',
    tokensUsed: 0,
    tokensTotal: 999999,
  },
  {
    id: 2,
    username: 'user1',
    password: '123456',
    role: 'user',
    avatar: 'U',
    displayName: '用户一',
    tokensUsed: 1280,
    tokensTotal: 5000,
  },
  {
    id: 3,
    username: 'user2',
    password: '123456',
    role: 'user',
    avatar: 'V',
    displayName: '用户二',
    tokensUsed: 3640,
    tokensTotal: 5000,
  },
]

// 模拟操作日志
const MOCK_LOGS = [
  { userId: 2, username: '用户一', action: '主图复刻', tokens: 120, time: '2026-06-10 14:23' },
  { userId: 2, username: '用户一', action: '图生图', tokens: 95, time: '2026-06-10 13:55' },
  { userId: 3, username: '用户二', action: '文生图', tokens: 80, time: '2026-06-10 12:40' },
  { userId: 2, username: '用户一', action: '摄影场景图', tokens: 110, time: '2026-06-10 11:30' },
  { userId: 3, username: '用户二', action: '主图复刻', tokens: 130, time: '2026-06-10 10:15' },
  { userId: 3, username: '用户二', action: '图生图', tokens: 90, time: '2026-06-09 17:48' },
  { userId: 2, username: '用户一', action: '文生图', tokens: 75, time: '2026-06-09 16:22' },
  { userId: 3, username: '用户二', action: '摄影场景图', tokens: 105, time: '2026-06-09 15:10' },
]

export const useUserStore = defineStore('user', () => {
  // 当前登录用户，初始从 localStorage 恢复
  const currentUser = ref(null)
  const users = ref(MOCK_USERS.map(u => ({ ...u })))
  const logs = ref([...MOCK_LOGS])

  // 从 localStorage 恢复登录状态
  const savedUser = localStorage.getItem('ai-studio-user')
  if (savedUser) {
    try {
      currentUser.value = JSON.parse(savedUser)
    } catch {
      localStorage.removeItem('ai-studio-user')
    }
  }

  const isLoggedIn = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  // 登录：匹配用户名和密码
  function login(username, password) {
    const found = users.value.find(
      u => u.username === username && u.password === password
    )
    if (!found) return { success: false, message: '用户名或密码错误' }

    const safeUser = {
      id: found.id,
      username: found.username,
      role: found.role,
      avatar: found.avatar,
      displayName: found.displayName,
    }
    currentUser.value = safeUser
    localStorage.setItem('ai-studio-user', JSON.stringify(safeUser))
    return { success: true }
  }

  // 退出登录
  function logout() {
    currentUser.value = null
    localStorage.removeItem('ai-studio-user')
  }

  // 消耗 token（生成操作时调用）
  function consumeTokens(amount, action) {
    if (!currentUser.value) return
    const user = users.value.find(u => u.id === currentUser.value.id)
    if (user) {
      user.tokensUsed += amount
      logs.value.unshift({
        userId: user.id,
        username: user.displayName,
        action,
        tokens: amount,
        time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      })
    }
  }

  // 获取指定用户信息（管理员用）
  function getUserById(id) {
    return users.value.find(u => u.id === id)
  }

  return {
    currentUser,
    users,
    logs,
    isLoggedIn,
    isAdmin,
    login,
    logout,
    consumeTokens,
    getUserById,
  }
})
