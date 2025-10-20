const THEME_KEY = 'theme'

export function getSystemTheme(){
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getStoredTheme(){
  if (typeof window === 'undefined') return null
  try { return localStorage.getItem(THEME_KEY) } catch { return null }
}

export function setStoredTheme(theme){
  try { localStorage.setItem(THEME_KEY, theme) } catch {}
}

export function applyTheme(theme){
  if (typeof document === 'undefined') return
  const html = document.documentElement
  if (theme === 'light') {
    html.classList.add('theme-light')
    html.classList.remove('theme-dark')
    html.setAttribute('data-theme', 'light')
  } else {
    html.classList.add('theme-dark')
    html.classList.remove('theme-light')
    html.setAttribute('data-theme', 'dark')
  }
}

export function resolveInitialTheme(){
  return getStoredTheme() || getSystemTheme()
}

export function applyInitialTheme(){
  const theme = resolveInitialTheme()
  applyTheme(theme)
}
