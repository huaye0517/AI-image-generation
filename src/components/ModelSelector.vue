<script setup>
import { models } from '@/data/models'
import { useGenerationStore } from '@/stores/generation'

// 生图模型选择（需求3）
const gen = useGenerationStore()
</script>

<template>
  <div class="space-y-2">
    <label class="text-xs font-medium text-[var(--color-muted)]">生图模型</label>
    <div class="space-y-2">
      <button
        v-for="m in models"
        :key="m.id"
        type="button"
        class="flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors"
        :class="
          gen.modelId === m.id
            ? 'border-[var(--color-primary)] bg-[var(--color-surface-2)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
        "
        @click="gen.setModel(m.id)"
      >
        <span
          class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
          :class="gen.modelId === m.id ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'"
        />
        <span class="min-w-0 flex-1">
          <span class="flex items-center gap-2">
            <span class="text-sm font-medium text-[var(--color-fg)]">{{ m.name }}</span>
            <span class="rounded bg-[var(--color-surface-2)] px-1.5 py-0.5 text-[10px] text-[var(--color-muted)]">{{ m.tag }}</span>
          </span>
          <span class="mt-0.5 block text-xs text-[var(--color-muted)]">{{ m.desc }}</span>
        </span>
      </button>
    </div>
  </div>
</template>
