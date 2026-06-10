<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import LoginModal from './LoginModal.vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const router = useRouter()

// 侧边栏导航项配置
const navItems = [
  { name: 'image-to-image', to: '/image-to-image', label: '图生图', desc: '参考图变换生成' },
  { name: 'text-to-image', to: '/text-to-image', label: '文生图', desc: '纯文本生成' },
  { name: 'scene', to: '/scene', label: '场景图', desc: '摄影场景生成' },
  { name: 'projects', to: '/projects', label: '历史项目', desc: '翻找旧数据' },
]

const showLoginModal = ref(false)

function handleLogout() {
  userStore.logout()
}

function goAdmin() {
  router.push('/admin')
}
</script>

<template>
  <aside
    class="flex h-full w-60 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]"
  >
    <!-- 品牌 Logo -->
    <div class="flex items-center gap-3 px-5 py-5">
      <div
        class="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-fg)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>
      <div class="leading-tight">
        <div class="text-base font-semibold text-[var(--color-fg)]">AI 生图工作室</div>
        <div class="text-xs text-[var(--color-muted)]">Image Studio</div>
      </div>
    </div>

    <!-- 导航菜单 -->
    <nav class="flex-1 space-y-1 px-3 py-2">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="group flex flex-col rounded-xl px-3 py-2.5 transition-colors"
        active-class="bg-[var(--color-surface-2)] ring-1 ring-[var(--color-primary)]"
      >
        <span class="text-sm font-medium text-[var(--color-fg)]">{{ item.label }}</span>
        <span class="text-xs text-[var(--color-muted)]">{{ item.desc }}</span>
      </RouterLink>
    </nav>

    <!-- 底部：用户区 + 主题切换 -->
    <div class="border-t border-[var(--color-border)] p-3 space-y-2">
      <!-- 已登录状态 -->
      <template v-if="userStore.isLoggedIn">
        <div class="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-3 space-y-2">
          <!-- 用户信息行 -->
          <div class="flex items-center gap-2">
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">
              {{ userStore.currentUser.avatar }}
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-sm font-medium text-[var(--color-fg)]">{{ userStore.currentUser.displayName }}</div>
              <div class="text-[11px] text-[var(--color-muted)]">
                {{ userStore.currentUser.role === 'admin' ? '管理员' : '普通用户' }}
              </div>
            </div>
          </div>

          <!-- Token 使用情况（仅普通用户显示自身的） -->
          <template v-if="userStore.currentUser.role !== 'admin'">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] text-[var(--color-muted)]">
                <span>Token 消耗</span>
                <span class="text-[var(--color-fg)]">
                  {{ userStore.getUserById(userStore.currentUser.id)?.tokensUsed ?? 0 }} /
                  {{ userStore.getUserById(userStore.currentUser.id)?.tokensTotal ?? 5000 }}
                </span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                <div
                  class="h-full rounded-full bg-[var(--color-primary)] transition-all"
                  :style="{
                    width: Math.min(
                      100,
                      ((userStore.getUserById(userStore.currentUser.id)?.tokensUsed ?? 0) /
                        (userStore.getUserById(userStore.currentUser.id)?.tokensTotal ?? 5000)) * 100
                    ) + '%'
                  }"
                />
              </div>
            </div>
          </template>

          <!-- 操作按钮 -->
          <div class="flex gap-2">
            <!-- 管理员入口 -->
            <button
              v-if="userStore.isAdmin"
              class="flex-1 rounded-lg border border-[var(--color-border)] py-1.5 text-xs text-[var(--color-fg)] hover:bg-[var(--color-surface)] transition-colors"
              @click="goAdmin"
            >
              管理控制台
            </button>
            <!-- 退出按钮 -->
            <button
              class="flex-1 rounded-lg border border-[var(--color-border)] py-1.5 text-xs text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-fg)] transition-colors"
              @click="handleLogout"
            >
              退出登录
            </button>
          </div>
        </div>
      </template>

      <!-- 未登录状态 -->
      <template v-else>
        <button
          class="flex w-full items-center gap-2.5 rounded-xl border border-dashed border-[var(--color-border)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface-2)]"
          @click="showLoginModal = true"
        >
          <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)]">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <div>
            <div class="text-sm font-medium text-[var(--color-fg)]">未登录</div>
            <div class="text-xs text-[var(--color-muted)]">点击登录账号</div>
          </div>
        </button>
      </template>

      <!-- 主题切换 -->
      <ThemeToggle class="w-full" />
    </div>
  </aside>

  <!-- 登录弹窗 -->
  <LoginModal v-if="showLoginModal" @close="showLoginModal = false" />
</template>
