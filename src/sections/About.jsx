import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TIMELINE = [
  { t: '2025', d: 'Senior Frontend Engineer — Focused on performance and motion.' },
  { t: '2023', d: 'Built several design systems and tooling for teams.' },
  { t: '2021', d: 'Led motion design exploration across product surfaces.' },
]

export default function About(){
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.tl-row')
      rows.forEach((row, i) => {
        gsap.from(row, {
          x: i % 2 === 0 ? -30 : 30,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: row, start: 'top 85%' }
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="container mx-auto px-6 md:pl-28">
      <h2 className="font-heading text-3xl">About</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4 flex items-start justify-center">
          <div className="relative group">
            <img src="/me.jpg" alt="Profile photo" loading="lazy" className="w-48 h-48 rounded-full object-cover ring-2 ring-white/10" />
            <div className="absolute inset-0 rounded-full ring-2 ring-neon/60 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 blur-sm" aria-hidden="true" />
          </div>
        </div>
        <div className="md:col-span-8">
          <p className="text-muted text-lg">I build calm, futuristic interfaces that balance performance, accessibility, and motion. I love pairing GSAP and Framer Motion with modern React patterns to create experiences that feel effortless.</p>
          <div className="mt-8 space-y-4">
            {TIMELINE.map((item, i) => (
              <div key={i} className="tl-row grid grid-cols-4 gap-4 items-start">
                <div className="col-span-1 font-mono text-neon">{item.t}</div>
                <div className="col-span-3 p-4 rounded-xl bg-surface ring-1 ring-white/10">{item.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
