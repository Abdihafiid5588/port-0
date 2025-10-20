#!/usr/bin/env node
/*
  Optimize images to AVIF/WebP at multiple widths.
  Usage: node scripts/optimize-images.cjs input.jpg public/images baseName
*/
const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

async function run(){
  const [ , , input, outDir, baseName ] = process.argv
  if (!input || !outDir || !baseName){
    console.log('Usage: node scripts/optimize-images.cjs input.jpg public/images baseName')
    process.exit(1)
  }
  const widths = [480, 768, 1024, 1440, 1920]
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

  for (const w of widths){
    const destAvif = path.join(outDir, `${baseName}-${w}.avif`)
    const destWebp = path.join(outDir, `${baseName}-${w}.webp`)
    await sharp(input).resize(w).toFormat('avif', { quality: 60 }).toFile(destAvif)
    await sharp(input).resize(w).toFormat('webp', { quality: 70 }).toFile(destWebp)
    console.log('Wrote', destAvif, 'and', destWebp)
  }
}

run().catch(e => { console.error(e); process.exit(1) })
