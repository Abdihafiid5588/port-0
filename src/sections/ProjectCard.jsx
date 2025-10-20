import React from 'react'
import { motion } from 'framer-motion'
import Badge from '../components/Badge'
import { buildSrcSet } from '../utils/buildSrcSet'

export default function ProjectCard({ project, onOpen }){
  const { title, summary, tags, image, id } = project
  const imgBase = image // e.g., '/images/dashboard'
  const imgSrc = `${imgBase}-768.webp`
  const srcSet = buildSrcSet(imgBase)

  return (
    <article className="rounded-2xl overflow-hidden bg-surface ring-1 ring-white/10">
      <button aria-label={`Open project ${title}`} onClick={onOpen} className="text-left block w-full focus-ring">
        <motion.div layoutId={`img-${id}`} className="aspect-video bg-[rgba(0,0,0,0.15)]">
          <picture>
            <source type="image/avif" srcSet={buildSrcSet(imgBase, [480, 768, 1024, 1440], 'avif')} />
            <img alt="" loading="lazy" src={imgSrc} srcSet={srcSet} className="w-full h-full object-cover" />
          </picture>
        </motion.div>
        <div className="p-4">
          <h3 className="font-heading text-lg">{title}</h3>
          <p className="text-sm mt-1 text-muted">{summary}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map(t => <Badge key={t}>{t}</Badge>)}
          </div>
        </div>
      </button>
    </article>
  )
}
