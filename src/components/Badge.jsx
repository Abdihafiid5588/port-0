import React from 'react'

export default function Badge({ children, className = '' }){
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-surface text-muted ring-1 ring-white/10 ${className}`}>
      {children}
    </span>
  )
}
