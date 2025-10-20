import React, { useEffect, useRef, useState } from 'react'
import useLockBodyScroll from '../utils/useLockBodyScroll'

const SECTIONS = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'work', label: 'Work', icon: '💼' },
  { id: 'skills', label: 'Skills', icon: '🛠️' },
  { id: 'about', label: 'About', icon: '👤' },
  { id: 'contact', label: 'Contact', icon: '✉️' }
]

export default function LeftNav(){
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const drawerRef = useRef(null)
  useLockBodyScroll(open)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id)
      })
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 })

    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const el = drawerRef.current
    if (!el) return

    const focusable = el.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first && first.focus()
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    el.addEventListener('keydown', handleKey)
    return () => el.removeEventListener('keydown', handleKey)
  }, [open])

  const NavItems = ({ onClick }) => (
    <ul className="flex flex-col items-center gap-3">
      {SECTIONS.map(s => (
        <li key={s.id}>
          <a href={`#${s.id}`} onClick={() => onClick?.()}
             className={`group focus-ring rounded-md p-2 flex flex-col items-center text-sm transition-colors ${active===s.id ? 'text-neon' : 'text-muted hover:text-text'}`}
             aria-label={s.label}
          >
            <span aria-hidden className="text-lg">{s.icon}</span>
            <span className="text-[11px] mt-1 opacity-80">{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      {/* Desktop vertical nav */}
      <nav role="navigation" aria-label="Primary" className="hidden md:flex fixed left-0 top-0 h-full w-20 p-3 z-40">
        <div className="glass rounded-2xl w-full h-[calc(100%-1rem)] mt-2 flex items-start justify-center py-4">
          <NavItems />
        </div>
      </nav>

      {/* Mobile hamburger */}
      <button
        aria-label="Open navigation"
        className="md:hidden fixed top-4 left-4 z-50 glass p-2 rounded-xl focus-ring"
        onClick={() => setOpen(true)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-text"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" aria-modal="true" role="dialog">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div ref={drawerRef} className="absolute top-0 left-0 h-full w-64 p-4 glass backdrop-blur-xl shadow-neon">
            <div className="flex items-center justify-between mb-4">
              <span className="font-heading text-lg">Menu</span>
              <button aria-label="Close navigation" onClick={() => setOpen(false)} className="focus-ring p-2 rounded-md">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 5.71L12 12l6.3 6.29-1.42 1.42L10.59 13.4 4.3 19.71 2.88 18.3 9.17 12 2.88 5.71 4.3 4.29l6.29 6.3 6.29-6.3z"/></svg>
              </button>
            </div>
            <NavItems onClick={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  )
}
