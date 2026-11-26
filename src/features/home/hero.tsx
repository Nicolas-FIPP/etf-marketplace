import { useMediaQuery } from '@/lib/use-media-query'
import { DesktopHero } from './desktop-hero'
import { MobileHero } from './mobile-hero'

export function Hero() {
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  return isDesktop ? <DesktopHero /> : <MobileHero />
}
