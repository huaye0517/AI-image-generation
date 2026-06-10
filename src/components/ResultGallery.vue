<script setup>
import { computed } from 'vue'
import { sizePresets } from '@/data/sizes'
import { useGenerationStore } from '@/stores/generation'

// 生成结果展示：加载时显示骨架屏，完成后显示占位缩略图
const gen = useGenerationStore()

// 当前尺寸对应的宽高比，用于占位框比例
const aspect = computed(() => {
  const s = sizePresets.find((x) => x.id === gen.sizeId) || sizePresets[0]
  return `${s.width} / ${s.height}`
})

// 网格列数：数量为偶数时两列，奇数时三列更协调
const cols = computed(() => (gen.count % 2 === 0 ? 'grid-cols-2' : 'grid-cols-3'))
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="mb-3 flex items-center justify-between">
      <span class="text-sm font-medium text-[var(--color-fg)]">生成结果</span>
      <span v-if="gen.results.length" class="text-xs text-[var(--color-muted)]">
        共 {{ gen.results.length }} 张
      </span>
    </div>

    <!-- 加载中：骨架屏 -->
    <div v-if="gen.isGenerating" class="grid gap-3" :class="cols">
      <div
        v-for="n in gen.count"
        :key="n"
        class="animate-pulse rounded-xl bg-[var(--color-surface-2)]"
        :style="{ aspectRatio: aspect }"
      />
    </div>

    <!-- 有结果：占位缩略图网格 -->
    <div v-else-if="gen.results.length" class="grid gap-3" :class="cols">
      <div
        v-for="r in gen.results"
        :key="r.id"
        class="group relative overflow-hidden rounded-xl border border-[var(--color-border)]"
        :style="{ background: r.cover, aspectRatio: aspect }"
      >
        <div
          class="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/40 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100"
        >
          <span class="text-xs text-white">预览占位</span>
          <span class="rounded bg-white/85 px-1.5 py-0.5 text-[10px] text-gray-800">下载</span>
        </div>
      </div>
    </div>

    <!-- 空态 -->
    <div
      v-else
      class="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] py-16 text-center"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-10 w-10 text-[var(--color-muted)]">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <div class="text-sm text-[var(--color-muted)]">尚未生成，配置参数后点击「开始生成」</div>
    </div>
  </div>
</template>
