import { DesktopHero } from './desktop-hero'
import { MobileHero } from './mobile-hero'

export function Hero() {
  return (
    <>
      <MobileHero />
      <DesktopHero />
    </>
  )
}
