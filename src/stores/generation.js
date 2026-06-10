import { defineStore } from 'pinia'
import { ref } from 'vue'
import { models } from '@/data/models'
import { sizePresets, RESOLUTION } from '@/data/sizes'

// 随机生成一组占位渐变色，用于模拟生成结果缩略图
const gradientPalettes = [
  ['#ff9a9e', '#fad0c4'],
  ['#a18cd1', '#fbc2eb'],
  ['#84fab0', '#8fd3f4'],
  ['#f6d365', '#fda085'],
  ['#30cfd0', '#330867'],
  ['#5ee7df', '#b490ca'],
  ['#667eea', '#764ba2'],
  ['#f093fb', '#f5576c'],
]

function randomGradient() {
  const [a, b] = gradientPalettes[Math.floor(Math.random() * gradientPalettes.length)]
  const angle = Math.floor(Math.random() * 360)
  return `linear-gradient(${angle}deg, ${a}, ${b})`
}

// 生成参数与结果的共享状态（模型 / 尺寸 / 分辨率 / 数量）
export const useGenerationStore = defineStore('generation', () => {
  const modelId = ref(models[0].id)
  const sizeId = ref(sizePresets[0].id)
  const count = ref(1)
  const resolution = RESOLUTION

  const isGenerating = ref(false)
  const results = ref([])

  function setModel(id) {
    modelId.value = id
  }
  function setSize(id) {
    sizeId.value = id
  }
  function setCount(n) {
    count.value = n
  }

  // 模拟生成：延迟后填充对应数量的占位图
  function generate() {
    if (isGenerating.value) return
    isGenerating.value = true
    results.value = []
    setTimeout(() => {
      results.value = Array.from({ length: count.value }, (_, i) => ({
        id: `${Date.now()}-${i}`,
        cover: randomGradient(),
      }))
      isGenerating.value = false
    }, 1600)
  }

  // 从历史项目载入参数
  function loadFromProject(project) {
    if (project.model) modelId.value = project.model
    if (project.size) sizeId.value = project.size
    if (project.count) count.value = project.count
  }

  return {
    modelId,
    sizeId,
    count,
    resolution,
    isGenerating,
    results,
    setModel,
    setSize,
    setCount,
    generate,
    loadFromProject,
  }
})
