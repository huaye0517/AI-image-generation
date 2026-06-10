<script setup>
import { sizePresets } from '@/data/sizes'
import { useGenerationStore } from '@/stores/generation'

// 尺寸选择 + 固定分辨率展示（需求5、6）
const gen = useGenerationStore()
</script>

<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <label class="text-xs font-medium text-[var(--color-muted)]">输出尺寸</label>
      <span class="text-[10px] text-[var(--color-muted)]">分辨率 {{ gen.resolution }} 像素/英寸</span>
    </div>
    <div class="grid grid-cols-3 gap-2">
      <button
        v-for="s in sizePresets"
        :key="s.id"
        type="button"
        class="flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 transition-colors"
        :class="
          gen.sizeId === s.id
            ? 'border-[var(--color-primary)] bg-[var(--color-surface-2)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
        "
        @click="gen.setSize(s.id)"
      >
        <span class="text-sm font-medium text-[var(--color-fg)]">{{ s.label }}</span>
        <span class="text-[10px] text-[var(--color-muted)]">{{ s.ratio }} · {{ s.desc }}</span>
      </button>
    </div>
  </div>
</template>
