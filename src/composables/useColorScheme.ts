import { ref, readonly } from 'vue'
import type { Ref } from 'vue'

type ColorScheme = 'auto' | 'light' | 'dark'

const STORAGE_KEY = 'color-scheme'
const DARK_CLASS = 'dark'

function getStored(): ColorScheme {
  if (typeof window === 'undefined') return 'auto'
  return (localStorage.getItem(STORAGE_KEY) as ColorScheme) ?? 'auto'
}

function applyScheme(scheme: ColorScheme) {
  if (typeof window === 'undefined') return
  const isDark =
    scheme === 'dark' ||
    (scheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle(DARK_CLASS, isDark)
}

const current: Ref<ColorScheme> = ref('auto')

export function useColorScheme() {
  function init() {
    const stored = getStored()
    current.value = stored
    applyScheme(stored)
  }

  function set(scheme: ColorScheme) {
    current.value = scheme
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, scheme)
    }
    applyScheme(scheme)
  }

  return {
    current: readonly(current),
    init,
    set,
  }
}
