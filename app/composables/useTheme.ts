export function useTheme() {
  const isDark = useState<boolean>('theme-dark', () => false)

  function toggle() {
    isDark.value = !isDark.value
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', isDark.value)
      localStorage.setItem('birthday-theme', isDark.value ? 'dark' : 'light')
    }
  }

  function init() {
    if (import.meta.client) {
      const saved = localStorage.getItem('birthday-theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDark.value = saved === 'dark' || (!saved && prefersDark)
      document.documentElement.classList.toggle('dark', isDark.value)
    }
  }

  return { isDark, toggle, init }
}
