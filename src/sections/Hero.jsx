import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useRafThrottle from '../utils/useRafThrottle'
import GlintButton from '../components/GlintButton'

gsap.registerPlugin(ScrollTrigger)

function useReduced(){
  if (typeof window === 'undefined') return true
  const env = import.meta.env.PREFER_REDUCED_MOTION === 'true'
  if (env) return true
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Hero(){
  const reduced = useReduced()
  const rootRef = useRef(null)
  const cardRef = useRef(null)
  const orbFastRef = useRef(null)
  const orbSlowRef = useRef(null)
  const headlineRef = useRef(null)
  const [ctaInView, setCtaInView] = useState(false)

  const intensity = Math.max(0, Math.min(1, Number(import.meta.env.VITE_PARALLAX_INTENSITY ?? 0.6)))

  // Headline split into words for reveal
  const title = 'Building calm, futuristic web experiences'.split(' ')

  useEffect(() => {
    if (!rootRef.current) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Entrance stagger for headline
      if (!reduced){
        gsap.from(headlineRef.current.querySelectorAll('.word'), {
          yPercent: 100,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          clipPath: 'inset(0% 0% 100% 0%)',
        })
      }

      // Scroll parallax timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: '+=1200',
          scrub: 0.6,
        }
      })

      tl.to('.bg-gradient', { yPercent: 6 * intensity }, 0)
        .to(orbSlowRef.current, { x: 10 * intensity, y: 12 * intensity }, 0)
        .to(orbFastRef.current, { x: -22 * intensity, y: -18 * intensity, scale: 1.05 }, 0)
        .to(cardRef.current, { y: 10 * intensity, rotate: -2 }, 0)
        .to(headlineRef.current, { y: 6 * intensity }, 0)

      // Idle float
      if (!reduced){
        gsap.to([cardRef.current, orbFastRef.current, orbSlowRef.current], {
          y: 8,
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        })
      }

      mm.add('(pointer:fine)', () => {
        if (reduced) return
        const setCard = gsap.quickTo(cardRef.current, 'rotate', { duration: 0.2 })
        const setCardX = gsap.quickTo(cardRef.current, 'x', { duration: 0.2 })
        const setCardY = gsap.quickTo(cardRef.current, 'y', { duration: 0.2 })
        const setOrbF = gsap.quickSetter(orbFastRef.current, 'x', 'px')
        const setOrbFy = gsap.quickSetter(orbFastRef.current, 'y', 'px')
        const setOrbS = gsap.quickSetter(orbSlowRef.current, 'x', 'px')
        const setOrbSy = gsap.quickSetter(orbSlowRef.current, 'y', 'px')

        const handle = (e) => {
          const { innerWidth: w, innerHeight: h } = window
          const cx = (e.clientX / w - 0.5)
          const cy = (e.clientY / h - 0.5)
          setCard(cx * 12 * intensity)
          setCardX(cx * 12 * intensity)
          setCardY(cy * 12 * intensity)
          setOrbF(-cx * 18 * intensity)
          setOrbFy(-cy * 18 * intensity)
          setOrbS(cx * 10 * intensity)
          setOrbSy(cy * 10 * intensity)
        }
        const throttled = (fn => {
          let raf = 0
          return (e) => {
            if (raf) return
            raf = requestAnimationFrame(() => { raf = 0; fn(e) })
          }
        })(handle)
        window.addEventListener('pointermove', throttled)
        return () => window.removeEventListener('pointermove', throttled)
      })

      // CTA pulse when in view
      const observer = new IntersectionObserver(([entry]) => setCtaInView(entry.isIntersecting), { threshold: 0.4 })
      const cta = document.getElementById('cta-primary')
      if (cta) observer.observe(cta)
      return () => {
        observer.disconnect()
        mm.revert()
      }
    }, rootRef)

    return () => ctx.revert()
  }, [reduced, intensity])

  const ctaAnim = useMemo(() => ({
    initial: { scale: 1 },
    animate: { scale: ctaInView ? 1.03 : 1, boxShadow: ctaInView ? '0 0 16px rgba(0,245,255,0.35)' : '0 0 0 rgba(0,0,0,0)' },
    transition: { type: 'spring', stiffness: 260, damping: 22 }
  }), [ctaInView])

  return (
    <div ref={rootRef} className="w-full mx-auto px-6 md:pl-28 md:pr-10 mt-8 md:mt-0">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left column - centered content within column */}
        <div className="md:col-span-5 flex justify-center">
          <div className="max-w-xl text-center md:text-center">
            <h1 ref={headlineRef} className="font-heading text-4xl sm:text-5xl md:text-6xl leading-tight font-extrabold">
              {title.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-top">
                  <motion.span className="word inline-block px-1"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24, delay: i * 0.04 }}
                  >{w}{' '}</motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-4 text-lg text-muted">
              I craft accessible interfaces with motion that stays out of the way — smooth, responsive, and delightful.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <motion.div id="cta-primary" {...ctaAnim}>
                <GlintButton onClick={() => document.getElementById('work')?.scrollIntoView({behavior: 'smooth'})}>
                  View Work
                </GlintButton>
              </motion.div>
              <a href="#contact" className="focus-ring rounded-xl px-5 py-3 border border-glass text-text/90 hover:text-text hover:border-neon/40 transition-colors">Contact</a>
            </div>
          </div>
        </div>

        {/* Right column - visual composition */}
        <div className="md:col-span-7 relative min-h-[360px]">
          {/* Orbs */}
          <div ref={orbSlowRef} className="parallax-slow absolute -top-6 -left-6 w-40 h-40 rounded-full bg-neon/10 ring-1 ring-neon/30 blur-xl" />
          <div ref={orbFastRef} className="parallax-fast absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-accent/10 ring-1 ring-accent/40 blur-xl" />
          {/* Card */}
          <div ref={cardRef} className="card absolute inset-8 rounded-3xl bg-surface/70 ring-1 ring-white/10 shadow-neon overflow-hidden">
            <div className="h-full w-full grid grid-cols-2">
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Now shipping</p>
                  <p className="mt-1 font-heading text-xl">GSAP + Framer + Tailwind</p>
                  <p className="mt-2 text-sm text-muted">Scroll-linked timelines, pointer parallax, and subtle idle motion.</p>
                </div>
                <div className="text-[11px] text-muted">Prefer less motion? We respect your settings.</div>
              </div>
              <div className="p-6 flex items-center justify-center">
                <svg className="w-24 h-24 text-neon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="7" opacity=".6"/><circle cx="12" cy="12" r="4" /><path d="M12 3v3m0 12v3M3 12h3m12 0h3" opacity=".6"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
