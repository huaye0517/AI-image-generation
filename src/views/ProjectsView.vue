<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { mockProjects } from '@/data/mockProjects'
import { models } from '@/data/models'
import { sizePresets, RESOLUTION } from '@/data/sizes'
import { useGenerationStore } from '@/stores/generation'

// 历史项目浏览页（需求4）：搜索 + 筛选 + 详情弹窗 + 载入参数
const router = useRouter()
const gen = useGenerationStore()

const keyword = ref('')
const filterModel = ref('all')
const filterSize = ref('all')
const selected = ref(null)

// 按关键词、模型、尺寸过滤历史项目
const filteredProjects = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return mockProjects.filter((p) => {
    const matchKw = !kw || p.title.toLowerCase().includes(kw) || p.prompt.toLowerCase().includes(kw)
    const matchModel = filterModel.value === 'all' || p.model === filterModel.value
    const matchSize = filterSize.value === 'all' || p.size === filterSize.value
    return matchKw && matchModel && matchSize
  })
})

function openDetail(project) {
  selected.value = project
}
function closeDetail() {
  selected.value = null
}

// 载入历史参数到生成页并跳转
function loadToGenerator(project) {
  gen.loadFromProject(project)
  closeDetail()
  router.push(project.type === 'scene' ? '/scene' : '/replicate')
}
</script>

<template>
  <div class="space-y-5">
    <!-- 搜索与筛选 -->
    <div class="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
      <div class="relative min-w-[200px] flex-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索项目标题或提示词…"
          class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] py-2 pl-9 pr-3 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>
      <select
        v-model="filterModel"
        class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
      >
        <option value="all">全部模型</option>
        <option v-for="m in models" :key="m.id" :value="m.id">{{ m.name }}</option>
      </select>
      <select
        v-model="filterSize"
        class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
      >
        <option value="all">全部尺寸</option>
        <option v-for="s in sizePresets" :key="s.id" :value="s.id">{{ s.label }}</option>
      </select>
    </div>

    <!-- 项目网格 -->
    <div v-if="filteredProjects.length" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <button
        v-for="p in filteredProjects"
        :key="p.id"
        type="button"
        class="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-left shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5"
        @click="openDetail(p)"
      >
        <div class="relative h-32 w-full" :style="{ background: p.cover }">
          <span class="absolute left-2 top-2 rounded bg-black/45 px-1.5 py-0.5 text-[10px] text-white">{{ p.typeLabel }}</span>
        </div>
        <div class="space-y-1 p-3">
          <div class="truncate text-sm font-medium text-[var(--color-fg)]">{{ p.title }}</div>
          <div class="flex items-center justify-between text-[11px] text-[var(--color-muted)]">
            <span>{{ p.modelName }}</span>
            <span>{{ p.size }}</span>
          </div>
          <div class="text-[11px] text-[var(--color-muted)]">{{ p.createdAt }} · {{ p.count }} 张</div>
        </div>
      </button>
    </div>

    <!-- 空态 -->
    <div v-else class="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--color-border)] py-20 text-center">
      <div class="text-sm text-[var(--color-muted)]">没有匹配的历史项目</div>
    </div>

    <!-- 详情弹窗 -->
    <div
      v-if="selected"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="closeDetail"
    >
      <div class="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
        <div class="h-40 w-full" :style="{ background: selected.cover }" />
        <div class="space-y-3 p-5">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-base font-semibold text-[var(--color-fg)]">{{ selected.title }}</div>
              <div class="text-xs text-[var(--color-muted)]">{{ selected.typeLabel }} · {{ selected.createdAt }}</div>
            </div>
            <button type="button" class="text-[var(--color-muted)] hover:text-[var(--color-fg)]" @click="closeDetail">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center text-xs">
            <div class="rounded-lg bg-[var(--color-surface-2)] py-2">
              <div class="text-[var(--color-muted)]">模型</div>
              <div class="font-medium text-[var(--color-fg)]">{{ selected.modelName }}</div>
            </div>
            <div class="rounded-lg bg-[var(--color-surface-2)] py-2">
              <div class="text-[var(--color-muted)]">尺寸</div>
              <div class="font-medium text-[var(--color-fg)]">{{ selected.size }}</div>
            </div>
            <div class="rounded-lg bg-[var(--color-surface-2)] py-2">
              <div class="text-[var(--color-muted)]">数量</div>
              <div class="font-medium text-[var(--color-fg)]">{{ selected.count }} 张</div>
            </div>
          </div>

          <div class="space-y-1">
            <div class="text-xs text-[var(--color-muted)]">提示词 · 分辨率 {{ RESOLUTION }} 像素/英寸</div>
            <div class="rounded-lg bg-[var(--color-surface-2)] px-3 py-2 text-sm leading-relaxed text-[var(--color-fg)]">
              {{ selected.prompt }}
            </div>
          </div>

          <button
            type="button"
            class="w-full rounded-xl bg-[var(--color-primary)] py-2.5 text-sm font-semibold text-[var(--color-primary-fg)] transition-colors hover:bg-[var(--color-primary-hover)]"
            @click="loadToGenerator(selected)"
          >
            载入参数到生成页
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
