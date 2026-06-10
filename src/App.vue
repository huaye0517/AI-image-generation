<script setup>
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'

// 顶层布局壳：左侧固定导航 + 右侧路由内容区
const route = useRoute()
</script>

<template>
  <div class="flex h-screen w-screen overflow-hidden">
    <AppSidebar />
    <main class="flex h-full flex-1 flex-col overflow-hidden">
      <!-- 顶部标题栏 -->
      <header
        class="flex h-14 shrink-0 items-center border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6"
      >
        <h1 class="text-base font-semibold text-[var(--color-fg)]">
          {{ route.meta.title || 'AI 生图工作室' }}
        </h1>
      </header>
      <!-- 路由内容 -->
      <div class="flex-1 overflow-auto p-6">
        <RouterView />
      </div>
    </main>
  </div>
</template>
