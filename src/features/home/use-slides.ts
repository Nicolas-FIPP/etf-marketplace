import { useState } from 'react'
import { slides } from './content'

export function useSlides() {
  const [index, setIndex] = useState(0)
  const slide = slides[index] ?? slides[0]

  return { index, slide, setIndex }
}
