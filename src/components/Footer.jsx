import React from 'react'

export default function Footer(){
  return (
    <footer className="py-10 text-center text-sm text-muted">
      <div className="container mx-auto px-6">© {new Date().getFullYear()} Your Name — Built with React, Tailwind, Framer Motion, and GSAP</div>
    </footer>
  )
}
