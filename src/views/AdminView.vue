<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

// 非管理员则跳转首页
if (!userStore.isAdmin) {
  router.replace('/')
}

// 当前选中的 Tab
const activeTab = ref('overview')
const tabs = [
  { id: 'overview', label: '用户概览' },
  { id: 'logs', label: '操作日志' },
]

// 日志筛选：按用户
const filterUserId = ref('all')

const filteredLogs = computed(() => {
  if (filterUserId.value === 'all') return userStore.logs
  return userStore.logs.filter(l => l.userId === Number(filterUserId.value))
})

// 普通用户列表（排除管理员）
const regularUsers = computed(() => userStore.users.filter(u => u.role !== 'admin'))

// 统计各动作次数
function actionCount(userId) {
  return userStore.logs.filter(l => l.userId === userId).length
}
</script>

<template>
  <div class="space-y-5">
    <!-- 页面标题 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-lg font-semibold text-[var(--color-fg)]">管理控制台</h2>
        <p class="text-sm text-[var(--color-muted)]">查看所有用户的 Token 消耗与操作记录</p>
      </div>
    </div>

    <!-- Tab 切换 -->
    <div class="flex gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1 w-fit">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="rounded-lg px-4 py-1.5 text-sm font-medium transition-colors"
        :class="activeTab === tab.id
          ? 'bg-[var(--color-primary)] text-white'
          : 'text-[var(--color-muted)] hover:text-[var(--color-fg)]'"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 用户概览 Tab -->
    <template v-if="activeTab === 'overview'">
      <!-- 汇总卡片 -->
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="text-xs text-[var(--color-muted)]">总用户数</div>
          <div class="mt-1 text-2xl font-bold text-[var(--color-fg)]">{{ regularUsers.length }}</div>
        </div>
        <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="text-xs text-[var(--color-muted)]">总 Token 消耗</div>
          <div class="mt-1 text-2xl font-bold text-[var(--color-fg)]">
            {{ regularUsers.reduce((s, u) => s + u.tokensUsed, 0).toLocaleString() }}
          </div>
        </div>
        <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="text-xs text-[var(--color-muted)]">总操作次数</div>
          <div class="mt-1 text-2xl font-bold text-[var(--color-fg)]">{{ userStore.logs.length }}</div>
        </div>
        <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="text-xs text-[var(--color-muted)]">平均消耗/次</div>
          <div class="mt-1 text-2xl font-bold text-[var(--color-fg)]">
            {{ userStore.logs.length ? Math.round(userStore.logs.reduce((s, l) => s + l.tokens, 0) / userStore.logs.length) : 0 }}
          </div>
        </div>
      </div>

      <!-- 用户列表 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
        <div class="border-b border-[var(--color-border)] px-4 py-3">
          <div class="text-sm font-medium text-[var(--color-fg)]">用户列表</div>
        </div>
        <div class="divide-y divide-[var(--color-border)]">
          <div
            v-for="user in regularUsers"
            :key="user.id"
            class="flex items-center gap-4 px-4 py-3"
          >
            <!-- 头像 -->
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
              {{ user.avatar }}
            </div>
            <!-- 信息 -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="text-sm font-medium text-[var(--color-fg)]">{{ user.displayName }}</span>
                <span class="text-xs text-[var(--color-muted)]">@{{ user.username }}</span>
              </div>
              <!-- Token 进度条 -->
              <div class="mt-1 flex items-center gap-2">
                <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]">
                  <div
                    class="h-full rounded-full transition-all"
                    :class="(user.tokensUsed / user.tokensTotal) > 0.8 ? 'bg-red-500' : 'bg-[var(--color-primary)]'"
                    :style="{ width: Math.min(100, (user.tokensUsed / user.tokensTotal) * 100) + '%' }"
                  />
                </div>
                <span class="shrink-0 text-[11px] text-[var(--color-muted)]">
                  {{ user.tokensUsed.toLocaleString() }} / {{ user.tokensTotal.toLocaleString() }}
                </span>
              </div>
            </div>
            <!-- 操作次数 -->
            <div class="text-right">
              <div class="text-sm font-medium text-[var(--color-fg)]">{{ actionCount(user.id) }} 次</div>
              <div class="text-[11px] text-[var(--color-muted)]">操作记录</div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- 操作日志 Tab -->
    <template v-if="activeTab === 'logs'">
      <!-- 用户筛选 -->
      <div class="flex items-center gap-3">
        <span class="text-sm text-[var(--color-muted)]">筛选用户：</span>
        <select
          v-model="filterUserId"
          class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
        >
          <option value="all">全部用户</option>
          <option v-for="u in regularUsers" :key="u.id" :value="u.id">{{ u.displayName }}</option>
        </select>
      </div>

      <!-- 日志表格 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] overflow-hidden">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-[var(--color-border)] bg-[var(--color-surface-2)]">
              <th class="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)]">时间</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)]">用户</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)]">操作</th>
              <th class="px-4 py-3 text-right text-xs font-medium text-[var(--color-muted)]">Token 消耗</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border)]">
            <tr
              v-for="(log, idx) in filteredLogs"
              :key="idx"
              class="hover:bg-[var(--color-surface-2)] transition-colors"
            >
              <td class="px-4 py-2.5 text-xs text-[var(--color-muted)]">{{ log.time }}</td>
              <td class="px-4 py-2.5">
                <span class="text-sm text-[var(--color-fg)]">{{ log.username }}</span>
              </td>
              <td class="px-4 py-2.5">
                <span class="inline-flex items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-2 py-0.5 text-xs text-[var(--color-fg)]">
                  {{ log.action }}
                </span>
              </td>
              <td class="px-4 py-2.5 text-right text-sm font-medium text-[var(--color-fg)]">
                {{ log.tokens }}
              </td>
            </tr>
            <tr v-if="filteredLogs.length === 0">
              <td colspan="4" class="px-4 py-8 text-center text-sm text-[var(--color-muted)]">暂无操作记录</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
