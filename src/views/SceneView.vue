<script setup>
import { ref, computed } from 'vue'
import { sceneTemplates, fieldLabels, buildPrompt } from '@/data/promptTemplates'
import ParamPanel from '@/components/ParamPanel.vue'
import ResultGallery from '@/components/ResultGallery.vue'

// 摄影场景图页：规范化提示词模板 + 结构化表单 + 实时 prompt 预览（需求2）
const activeTemplateId = ref(sceneTemplates[0].id)
// 当前结构化字段（可编辑），初始填充第一个模板
const fields = ref({ ...sceneTemplates[0].fields })

// 切换模板时用模板字段覆盖表单
function selectTemplate(tpl) {
  activeTemplateId.value = tpl.id
  fields.value = { ...tpl.fields }
}

// 实时拼接最终提示词
const finalPrompt = computed(() => buildPrompt(fields.value))
const fieldKeys = Object.keys(fieldLabels)
</script>

<template>
  <div class="grid grid-cols-1 gap-5 xl:grid-cols-12">
    <!-- 左侧：模板 + 结构化表单 + 预览 + 结果 -->
    <div class="space-y-5 xl:col-span-8">
      <!-- 模板选择 -->
      <div class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <div class="mb-3 text-sm font-medium text-[var(--color-fg)]">规范化提示词模板</div>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button
            v-for="tpl in sceneTemplates"
            :key="tpl.id"
            type="button"
            class="overflow-hidden rounded-xl border text-left transition-colors"
            :class="
              activeTemplateId === tpl.id
                ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)]'
                : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
            "
            @click="selectTemplate(tpl)"
          >
            <div class="h-16 w-full" :style="{ background: tpl.cover }" />
            <div class="px-2.5 py-2 text-xs font-medium text-[var(--color-fg)]">{{ tpl.name }}</div>
          </button>
        </div>
      </div>

      <!-- 结构化表单 -->
      <div class="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        <div class="text-sm font-medium text-[var(--color-fg)]">提示词要素（可编辑）</div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div v-for="key in fieldKeys" :key="key" class="space-y-1.5">
            <label class="text-xs text-[var(--color-muted)]">{{ fieldLabels[key] }}</label>
            <input
              v-model="fields[key]"
              type="text"
              class="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        </div>

        <!-- 最终提示词预览 -->
        <div class="space-y-1.5">
          <label class="text-xs text-[var(--color-muted)]">最终提示词预览</label>
          <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2.5 text-sm leading-relaxed text-[var(--color-fg)]">
            {{ finalPrompt || '请填写上方要素…' }}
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
