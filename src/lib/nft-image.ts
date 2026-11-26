export function thumbnail(src: string) {
  return src.replace(/\.webp$/, '-400.webp')
}

export function responsiveImage(src: string, sizes: string) {
  return { src, srcSet: `${thumbnail(src)} 400w, ${src} 800w`, sizes }
}
