<script setup>
import { countOptions } from '@/data/sizes'
import { useGenerationStore } from '@/stores/generation'

// 生成数量选择 1~4（需求7）
const gen = useGenerationStore()
</script>

<template>
  <div class="space-y-2">
    <label class="text-xs font-medium text-[var(--color-muted)]">生成数量</label>
    <div class="grid grid-cols-4 gap-2">
      <button
        v-for="n in countOptions"
        :key="n"
        type="button"
        class="rounded-lg border py-2 text-sm font-medium transition-colors"
        :class="
          gen.count === n
            ? 'border-[var(--color-primary)] bg-[var(--color-surface-2)] text-[var(--color-fg)]'
            : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-primary)]'
        "
        @click="gen.setCount(n)"
      >
        {{ n }} 张
      </button>
    </div>
  </div>
</template>
