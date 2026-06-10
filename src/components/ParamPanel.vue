<script setup>
import ModelSelector from './ModelSelector.vue'
import SizeSelector from './SizeSelector.vue'
import CountSelector from './CountSelector.vue'
import { useGenerationStore } from '@/stores/generation'

// 右侧参数面板：模型 / 尺寸 / 数量 + 生成按钮（复刻页与场景图页复用）
const gen = useGenerationStore()
</script>

<template>
  <div class="flex flex-col gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
    <ModelSelector />
    <SizeSelector />
    <CountSelector />

    <button
      type="button"
      class="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] py-3 text-sm font-semibold text-[var(--color-primary-fg)] transition-colors hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
      :disabled="gen.isGenerating"
      @click="gen.generate()"
    >
      <svg v-if="gen.isGenerating" class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4">
        <path d="M5 3l14 9-14 9V3z" />
      </svg>
      {{ gen.isGenerating ? '生成中…' : '开始生成' }}
    </button>
  </div>
</template>
