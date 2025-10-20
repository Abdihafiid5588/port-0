import React, { useEffect, useRef } from 'react'

function usePrefersReducedMotion(){
  if (typeof window === 'undefined') return true
  const fromEnv = import.meta.env.PREFER_REDUCED_MOTION === 'true'
  if (fromEnv) return true
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function ParticlesCanvas(){
  const enabled = (import.meta.env.VITE_ENABLE_PARTICLES ?? 'false') !== 'false'
  const canvasRef = useRef(null)
  const motionReduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!enabled) return
    if (motionReduced) return
    if (typeof window === 'undefined') return
    if (window.innerWidth < 768) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let dpr = Math.max(1, window.devicePixelRatio || 1)
    let frame = 0

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.4
    }))

    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = () => {
      frame = requestAnimationFrame(draw)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(0,245,255,0.55)'

      for (const p of particles){
        // simple repulse
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const dist2 = dx*dx + dy*dy
        if (dist2 < 160*160) {
          const force = 1 - Math.sqrt(dist2)/160
          p.vx += (dx / Math.sqrt(dist2 + 0.001)) * force * 0.06
          p.vy += (dy / Math.sqrt(dist2 + 0.001)) * force * 0.06
        }
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.98
        p.vy *= 0.98
        if (p.x < -10) p.x = window.innerWidth + 10
        if (p.x > window.innerWidth + 10) p.x = -10
        if (p.y < -10) p.y = window.innerHeight + 10
        if (p.y > window.innerHeight + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    draw()

    const move = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    const leave = () => { pointer.x = -9999; pointer.y = -9999 }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerleave', leave)
    }
  }, [enabled, motionReduced])

  if (!enabled || motionReduced) return null

  return (
    <canvas ref={canvasRef} className="fixed inset-0 -z-10 opacity-30" aria-hidden="true" />
  )
}
