import React from 'react'
import { motion } from 'framer-motion'

export default function GlintButton({ children, className = '', ...props }){
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`glint-btn relative inline-flex items-center justify-center rounded-xl px-5 py-3 bg-neon/10 text-neon border border-neon/30 shadow-neon focus-ring ${className}`}
      {...props}
    >
      <span className="relative z-10 font-medium">{children}</span>
    </motion.button>
  )
}
