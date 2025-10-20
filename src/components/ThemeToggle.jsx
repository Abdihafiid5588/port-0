import React, { useEffect, useState } from 'react'
import { applyTheme, getStoredTheme, setStoredTheme, getSystemTheme } from '../utils/theme'

export default function ThemeToggle(){
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const t = getStoredTheme() || getSystemTheme()
    setTheme(t)
    applyTheme(t)
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    setStoredTheme(next)
    applyTheme(next)
  }

  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'

  return (
    <button
      type="button"
      aria-label={label}
      onClick={toggle}
      className="glass focus-ring rounded-full p-3 shadow-neon hover:shadow-accent transition-shadow"
    >
      <span aria-hidden="true" className="block w-6 h-6">
        {theme === 'light' ? (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-accent"><path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.79 1.8-1.79zm10.48 0l1.79-1.79 1.79 1.79-1.79 1.79-1.79-1.79zM12 4V1h-1v3h1zm0 19v-3h-1v3h1zM4 13H1v-1h3v1zm19 0h-3v-1h3v1zM6.76 19.16l-1.8 1.79-1.79-1.79 1.79-1.79 1.8 1.79zM19.24 19.16l1.79 1.79 1.79-1.79-1.79-1.79-1.79 1.79zM12 18a6 6 0 100-12 6 6 0 000 12z"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-neon"><path d="M21.64 13A9 9 0 1111 2.36 7 7 0 0021.64 13z"/></svg>
        )}
      </span>
    </button>
  )
}
