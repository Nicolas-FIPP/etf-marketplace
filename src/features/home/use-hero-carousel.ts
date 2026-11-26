import Fade from 'embla-carousel-fade'
import { useMemo } from 'react'
import { autoplay } from '@/components/ui/carousel'

export const SLIDE_DELAY = 5000

export function useHeroPlugins() {
  return useMemo(() => [Fade(), autoplay(SLIDE_DELAY)], [])
}
