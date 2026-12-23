import { ref } from 'vue'

const isDark = ref(true)

export function useTheme() {
  const initTheme = () => {
    const savedTheme = localStorage.getItem('s2k_theme')
    if (savedTheme === 'light') {
      isDark.value = false
    } else {
      // Default to the dark blue theme
      isDark.value = true
    }
    applyTheme()
  }

  const applyTheme = () => {
    const root = document.documentElement
    if (isDark.value) {
      root.classList.add('dark')
      localStorage.setItem('s2k_theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('s2k_theme', 'light')
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark.value ? '#020817' : '#f8fafc')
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
