import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import useLockBodyScroll from '../utils/useLockBodyScroll'

export default function ProjectModal({ project, onClose }){
  const dialogRef = useRef(null)
  useLockBodyScroll(true)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    const first = dialogRef.current?.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    first && first.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!project) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${project.title} details`}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute inset-0 p-4 md:p-10 flex items-center justify-center">
        <motion.div
          ref={dialogRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="w-full max-w-3xl bg-surface rounded-2xl ring-1 ring-white/10 overflow-hidden"
        >
          <div className="relative">
            <motion.div layoutId={`img-${project.id}`} className="aspect-video bg-[rgba(0,0,0,0.15)]" />
            <button aria-label="Close" onClick={onClose} className="absolute top-3 right-3 glass rounded-full p-2 focus-ring">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 5.71L12 12l6.3 6.29-1.42 1.42L10.59 13.4 4.3 19.71 2.88 18.3 9.17 12 2.88 5.71 4.3 4.29l6.29 6.3 6.29-6.3z"/></svg>
            </button>
          </div>
          <div className="p-6">
            <h3 className="font-heading text-2xl">{project.title}</h3>
            <p className="mt-2 text-muted">{project.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map(t => (
                <span key={t} className="px-2 py-0.5 rounded-full bg-glass text-[12px]">{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
