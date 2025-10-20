import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const GROUPS = [
  { title: 'Frontend', items: [
    { name: 'React', val: 92 },
    { name: 'TypeScript', val: 86 },
    { name: 'CSS / Tailwind', val: 90 },
  ] },
  { title: 'Backend', items: [
    { name: 'Node.js', val: 78 },
    { name: 'GraphQL/REST', val: 80 },
    { name: 'Auth & Security', val: 74 },
  ] },
  { title: 'Tools', items: [
    { name: 'Testing', val: 76 },
    { name: 'CI/CD', val: 72 },
    { name: 'DX & Tooling', val: 84 },
  ] },
]

function useReduced(){
  if (typeof window === 'undefined') return true
  const env = import.meta.env.PREFER_REDUCED_MOTION === 'true'
  if (env) return true
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Skills(){
  const rootRef = useRef(null)
  const reduced = useReduced()

  useEffect(() => {
    if (!rootRef.current) return

    if (reduced){
      rootRef.current.querySelectorAll('[data-val]').forEach(el => {
        const target = Number(el.getAttribute('data-val'))
        el.style.width = `${target}%`
        const wrapper = el.closest('[role="progressbar"]')
        if (wrapper) wrapper.setAttribute('aria-valuenow', String(target))
      })
      return
    }

    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray('[data-val]')
      bars.forEach(bar => {
        const target = Number(bar.getAttribute('data-val'))
        gsap.fromTo(bar, { width: '0%' }, {
          width: `${target}%`,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: bar, start: 'top 80%' },
          onUpdate: function(){
            const p = Math.round(parseFloat(bar.style.width))
            const wrapper = bar.closest('[role="progressbar"]')
            if (wrapper) wrapper.setAttribute('aria-valuenow', String(p))
          },
          onComplete: function(){
            const wrapper = bar.closest('[role="progressbar"]')
            if (wrapper) wrapper.setAttribute('aria-valuenow', String(target))
          }
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={rootRef} className="container mx-auto px-6 md:pl-28">
      <h2 className="font-heading text-3xl">Skills</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {GROUPS.map(g => (
          <div key={g.title}>
            <h3 className="font-heading text-xl mb-4">{g.title}</h3>
            <div className="space-y-4">
              {g.items.map(item => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>{item.name}</span>
                    <span className="text-muted">{item.val}%</span>
                  </div>
                  <div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={0} aria-label={`${item.name} skill ${item.val}%`}>
                    <div className="skill-track">
                      <div className="skill-bar" data-val={item.val} style={{ width: 0 }} />
                    </div>
                    <span className="sr-only">{item.val}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
