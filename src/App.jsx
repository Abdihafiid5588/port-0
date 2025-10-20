import React, { Suspense, useEffect } from 'react'
import LeftNav from './components/LeftNav'
import ThemeToggle from './components/ThemeToggle'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import ProjectsGrid from './sections/ProjectsGrid'
import Skills from './sections/Skills'
import About from './sections/About'
import Contact from './sections/Contact'

const ParticlesCanvas = React.lazy(() => import('./components/ParticlesCanvas'))

export default function App(){
  useEffect(() => {
    document.body.classList.add('noise-overlay')
  }, [])

  return (
    <div className="min-h-screen relative">
      <div className="bg-gradient" aria-hidden="true" />
      <LeftNav />
      <main className="relative">
        <section id="home" className="min-h-screen flex items-center">
          <Hero />
        </section>
        <section id="work" className="py-24">
          <ProjectsGrid />
        </section>
        <section id="skills" className="py-24">
          <Skills />
        </section>
        <section id="about" className="py-24">
          <About />
        </section>
        <section id="contact" className="py-24">
          <Contact />
        </section>
        <Footer />
      </main>
      <div className="fixed right-4 bottom-4 z-40">
        <ThemeToggle />
      </div>
      <Suspense fallback={null}>
        <ParticlesCanvas />
      </Suspense>
    </div>
  )
}
