import { ref } from 'vue'

const isDark = ref(false)

export function useTheme() {
  const initTheme = () => {
    const savedTheme = localStorage.getItem('s2k_reading_theme')
    isDark.value = savedTheme === 'dark'
    applyTheme()
  }

  const applyTheme = () => {
    const root = document.documentElement
    if (isDark.value) {
      root.classList.add('dark')
      localStorage.setItem('s2k_reading_theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('s2k_reading_theme', 'light')
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark.value ? '#191614' : '#F6F2EB')
    }
  }

  const toggleTheme = () => {
    isDark.value = !isDark.value
    applyTheme()
  }

  return {
    isDark,
    initTheme,
    toggleTheme
  }
}
