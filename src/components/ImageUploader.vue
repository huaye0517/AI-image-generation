<script setup>
import { ref } from 'vue'

// 参考主图上传（拖拽 + 点击选择 + 预览），供主图复刻页使用
const preview = defineModel({ default: '' })
const fileInput = ref(null)
const isDragging = ref(false)

// 读取文件并生成本地预览
function readFile(file) {
  if (!file || !file.type.startsWith('image/')) return
  const reader = new FileReader()
  reader.onload = (e) => {
    preview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

function onPick(e) {
  readFile(e.target.files?.[0])
}

function onDrop(e) {
  isDragging.value = false
  readFile(e.dataTransfer.files?.[0])
}

function clearImage() {
  preview.value = ''
  if (fileInput.value) fileInput.value.value = ''
}
</script>

<template>
  <div class="space-y-2">
    <label class="text-xs font-medium text-[var(--color-muted)]">参考主图</label>

    <!-- 已上传：显示预览 -->
    <div
      v-if="preview"
      class="group relative overflow-hidden rounded-xl border border-[var(--color-border)]"
    >
      <img :src="preview" alt="参考图预览" class="block w-full object-contain" />
      <button
        type="button"
        class="absolute right-2 top-2 rounded-lg bg-black/55 px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
        @click="clearImage"
      >
        移除
      </button>
    </div>

    <!-- 未上传：拖拽/点击上传区 -->
    <div
      v-else
      class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors"
      :class="isDragging ? 'border-[var(--color-primary)] bg-[var(--color-surface-2)]' : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'"
      @click="fileInput?.click()"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-8 w-8 text-[var(--color-muted)]">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
      <div class="text-sm text-[var(--color-fg)]">点击或拖拽上传参考主图</div>
      <div class="text-xs text-[var(--color-muted)]">支持 JPG / PNG，用于 1:1 复刻</div>
    </div>

    <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="onPick" />
  </div>
</template>
