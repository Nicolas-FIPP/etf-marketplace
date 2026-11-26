import { Link } from '@tanstack/react-router'
import { CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { responsiveImage } from '@/lib/nft-image'
import { useElapsed } from '@/lib/use-elapsed'
import { slides } from './content'
import { SLIDE_DELAY } from './use-hero-carousel'

interface FeaturedSlidesProps {
  size: number
  className: string
}

export function FeaturedSlides({ size, className }: FeaturedSlidesProps) {
  const preload = useElapsed(SLIDE_DELAY / 2)

  return (
    <CarouselContent>
      {slides.map(({ id, name, image }, index) => (
        <CarouselItem key={id}>
          {index === 0 || preload ? (
            <Link to="/nfts/$id" params={{ id }} className="block">
              <img
                {...responsiveImage(image, `${size}px`)}
                alt={`${name}, NFT em destaque`}
                width={size}
                height={size}
                fetchPriority={index === 0 ? 'high' : 'low'}
                className={className}
              />
            </Link>
          ) : (
            <div className={className} />
          )}
        </CarouselItem>
      ))}
    </CarouselContent>
  )
}

export function slideLabel(index: number) {
  return `Ver destaque ${slides[index]?.name}`
}
