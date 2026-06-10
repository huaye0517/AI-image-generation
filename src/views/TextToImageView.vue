<script setup>
import { ref } from 'vue'
import ParamPanel from '@/components/ParamPanel.vue'
import ResultGallery from '@/components/ResultGallery.vue'

// 文生图页面：输入文字描述，生成对应图片
const prompt = ref('')
const negativePrompt = ref('')
const isGenerating = ref(false)
const results = ref([])

async function handleGenerate() {
  if (!prompt.value.trim()) return
  isGenerating.value = true
  // TODO: 接入实际 API
  setTimeout(() => {
    isGenerating.value = false
  }, 1500)
}
</script>

<template>
  <div class="grid grid-cols-1 gap-5 xl:grid-cols-12">
    <!-- 左侧：输入区域 -->
    <div class="space-y-5 xl:col-span-8">
      <!-- 提示词输入 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <div class="mb-3 text-sm font-medium text-[var(--color-fg)]">正向提示词</div>
        <textarea
          v-model="prompt"
          rows="4"
          placeholder="描述你想生成的图片内容，例如：一只可爱的猫咪坐在窗边，阳光照射，写实风格..."
          class="w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder-[var(--color-muted)] outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
        />
      </div>

      <!-- 负向提示词 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <div class="mb-3 text-sm font-medium text-[var(--color-fg)]">负向提示词</div>
        <textarea
          v-model="negativePrompt"
          rows="3"
          placeholder="描述不希望出现的内容，例如：模糊、低质量、变形..."
          class="w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder-[var(--color-muted)] outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
        />
      </div>

      <!-- 生成结果 -->
      <ResultGallery :images="results" :loading="isGenerating" />
    </div>

    <!-- 右侧：参数面板 -->
    <div class="xl:col-span-4">
      <ParamPanel @generate="handleGenerate" :loading="isGenerating" />
    </div>
  </div>
</template>
