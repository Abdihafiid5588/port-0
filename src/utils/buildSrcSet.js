export function buildSrcSet(basePath, widths = [480, 768, 1024, 1440, 1920], ext = 'webp'){
  // Produces srcset like /img/pic-480.webp 480w, ...
  return widths.map(w => `${basePath}-${w}.${ext} ${w}w`).join(', ')
}
