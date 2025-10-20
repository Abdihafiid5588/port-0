import React, { Suspense, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Badge from '../components/Badge'
import ProjectCard from './ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ProjectModal = React.lazy(() => import('./ProjectModal'))

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    id: 'p1',
    title: 'Interactive Dashboard',
    summary: 'Realtime analytics with fluid motion and accessible design.',
    tags: ['React', 'GSAP', 'Tailwind'],
    image: '/images/dashboard',
  },
  {
    id: 'p2',
    title: 'E-commerce Motion',
    summary: 'Delightful micro-interactions with performance in mind.',
    tags: ['Framer Motion', 'React'],
    image: '/images/shop',
  },
  {
    id: 'p3',
    title: 'Marketing Microsite',
    summary: 'Scroll-driven storytelling with parallax and reveals.',
    tags: ['GSAP', 'ScrollTrigger'],
    image: '/images/micro',
  },
]

const ALL_TAGS = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))]

export default function ProjectsGrid(){
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.tags.includes(filter)), [filter])

  // Reveal on scroll
  React.useEffect(() => {
    const cards = gsap.utils.toArray('.project-card')
    const anim = gsap.from(cards, { y: 40, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '#work', start: 'top 70%' } })
    return () => { anim && anim.kill() }
  }, [])

  return (
    <div className="container mx-auto px-6 md:pl-28">
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {ALL_TAGS.map(tag => (
          <button key={tag} onClick={() => setFilter(tag)} className={`focus-ring rounded-full px-3 py-1 border ${filter===tag ? 'border-neon text-neon' : 'border-white/10 text-muted hover:text-text'}`}>
            {tag}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map(p => (
            <motion.div layout key={p.id} className="project-card"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              <ProjectCard project={p} onOpen={() => setActive(p)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Suspense fallback={null}>
        <AnimatePresence>
          {active && (
            <ProjectModal project={active} onClose={() => setActive(null)} />
          )}
        </AnimatePresence>
      </Suspense>
    </div>
  )
}
