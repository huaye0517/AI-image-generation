<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const emit = defineEmits(['close'])

const username = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

function handleLogin() {
  if (!username.value.trim() || !password.value.trim()) {
    errorMsg.value = '请输入用户名和密码'
    return
  }
  loading.value = true
  errorMsg.value = ''

  // 模拟异步（前端 mock 无需真实请求）
  setTimeout(() => {
    const result = userStore.login(username.value.trim(), password.value)
    loading.value = false
    if (result.success) {
      emit('close')
    } else {
      errorMsg.value = result.message
    }
  }, 400)
}

function handleKeydown(e) {
  if (e.key === 'Enter') handleLogin()
}
</script>

<template>
  <!-- 遮罩层 -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <!-- 弹窗 -->
    <div class="w-full max-w-sm rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl">
      <!-- 标题 -->
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-base font-semibold text-[var(--color-fg)]">登录账号</h2>
        <button
          class="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-fg)]"
          @click="emit('close')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- 表单 -->
      <div class="space-y-4">
        <div class="space-y-1.5">
          <label class="text-xs text-[var(--color-muted)]">用户名</label>
          <input
            v-model="username"
            type="text"
            placeholder="请输入用户名"
            autocomplete="username"
            class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
            @keydown="handleKeydown"
          />
        </div>

        <div class="space-y-1.5">
          <label class="text-xs text-[var(--color-muted)]">密码</label>
          <input
            v-model="password"
            type="password"
            placeholder="请输入密码"
            autocomplete="current-password"
            class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
            @keydown="handleKeydown"
          />
        </div>

        <!-- 错误提示 -->
        <p v-if="errorMsg" class="text-xs text-red-500">{{ errorMsg }}</p>

        <!-- 测试账号提示 -->
        <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] p-3 text-xs text-[var(--color-muted)]">
          <div class="mb-1 font-medium text-[var(--color-fg)]">测试账号</div>
          <div>管理员：admin / admin123</div>
          <div>普通用户：user1 / 123456</div>
        </div>

        <!-- 登录按钮 -->
        <button
          :disabled="loading"
          class="w-full rounded-xl bg-[var(--color-primary)] py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          @click="handleLogin"
        >
          {{ loading ? '登录中…' : '登录' }}
        </button>
      </div>
    </div>
  </div>
</template>
