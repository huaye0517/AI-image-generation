import { defineStore } from 'pinia'
import { useDark, useToggle } from '@vueuse/core'

// 主题状态：基于 @vueuse 的 useDark，把 dark 类挂到 <html> 并持久化到 localStorage
export const useThemeStore = defineStore('theme', () => {
  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    storageKey: 'ai-studio-theme',
  })
  const toggleTheme = useToggle(isDark)

  return { isDark, toggleTheme }
})
