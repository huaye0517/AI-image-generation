<script setup>
import { ref } from 'vue'
import ImageUploader from '@/components/ImageUploader.vue'
import ParamPanel from '@/components/ParamPanel.vue'
import ResultGallery from '@/components/ResultGallery.vue'

// 图生图页面：上传参考图，结合提示词生成新图
const sourceImage = ref('')

const params = ref({
  prompt: '',
  negativePrompt: '',
  strength: 70, // 图像重绘强度，越高越偏向提示词
  background: 'none',
  backgroundCustom: '',
  lighting: 'none',
  lightingCustom: '',
  angle: 'none',
  angleCustom: '',
  notes: '',
})

const backgroundOptions = [
  { value: 'none', label: '无' },
  { value: 'white', label: '纯白背景' },
  { value: 'solid', label: '纯色背景' },
  { value: 'origin', label: '保留原背景' },
  { value: 'custom', label: '自定义' },
]

const lightingOptions = [
  { value: 'none', label: '无' },
  { value: 'soft', label: '柔和均匀' },
  { value: 'bright', label: '明亮通透' },
  { value: 'hard', label: '硬光质感' },
  { value: 'natural', label: '自然光' },
  { value: 'custom', label: '自定义' },
]

const angleOptions = [
  { value: 'none', label: '无' },
  { value: 'front', label: '正面平铺' },
  { value: 'deg45', label: '45 度展示' },
  { value: 'top', label: '俯拍' },
  { value: 'side', label: '侧面' },
  { value: 'custom', label: '自定义' },
]
</script>

<template>
  <div class="grid grid-cols-1 gap-5 xl:grid-cols-12">
    <!-- 左侧：参数区 + 结果 -->
    <div class="space-y-5 xl:col-span-8">
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <!-- 原始图上传 -->
        <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="mb-3 text-sm font-medium text-[var(--color-fg)]">上传参考图</div>
          <ImageUploader v-model="sourceImage" />
        </div>

        <!-- 参数调整 -->
        <div class="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div class="text-sm font-medium text-[var(--color-fg)]">生成参数</div>

          <!-- 重绘强度 -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-[var(--color-muted)]">重绘强度</span>
              <span class="font-medium text-[var(--color-fg)]">{{ params.strength }}%</span>
            </div>
            <input
              v-model.number="params.strength"
              type="range"
              min="0"
              max="100"
              class="w-full accent-[var(--color-primary)]"
            />
            <div class="flex justify-between text-[10px] text-[var(--color-muted)]">
              <span>贴近原图</span>
              <span>偏向提示词</span>
            </div>
          </div>

          <!-- 背景 -->
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">背景</label>
            <select
              v-model="params.background"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option v-for="o in backgroundOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
            <input
              v-if="params.background === 'custom'"
              v-model="params.backgroundCustom"
              type="text"
              placeholder="描述自定义背景，例如：渐变蓝色、木纹桌面…"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <!-- 光照 -->
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">光照</label>
            <select
              v-model="params.lighting"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option v-for="o in lightingOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
            <input
              v-if="params.lighting === 'custom'"
              v-model="params.lightingCustom"
              type="text"
              placeholder="描述自定义光照，例如：黄金时刻侧光、霓虹灯氛围…"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <!-- 拍摄角度 -->
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">拍摄角度</label>
            <select
              v-model="params.angle"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option v-for="o in angleOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
            <input
              v-if="params.angle === 'custom'"
              v-model="params.angleCustom"
              type="text"
              placeholder="描述自定义角度，例如：仰拍 30 度、斜后方视角…"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- 提示词区域 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <div class="mb-3 text-sm font-medium text-[var(--color-fg)]">提示词</div>
        <div class="space-y-3">
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">正向提示词</label>
            <textarea
              v-model="params.prompt"
              rows="4"
              placeholder="描述希望生成的内容，例如：一件红色连衣裙，电商白底图，清晰细节…"
              class="w-full resize-y rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">负向提示词</label>
            <textarea
              v-model="params.negativePrompt"
              rows="3"
              placeholder="描述不希望出现的内容，例如：模糊、低质量、变形、水印…"
              class="w-full resize-y rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">补充描述</label>
            <textarea
              v-model="params.notes"
              rows="3"
              placeholder="其他补充说明，例如：保留 logo、突出纹理细节…"
              class="w-full resize-y rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- 生成结果 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <ResultGallery />
      </div>
    </div>

    <!-- 右侧：参数面板 -->
    <div class="xl:col-span-4">
      <ParamPanel />
    </div>
  </div>
</template>
