import { Link } from '@tanstack/react-router'
import { CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { slides } from './content'

interface FeaturedSlidesProps {
  size: number
  className: string
}

export function FeaturedSlides({ size, className }: FeaturedSlidesProps) {
  return (
    <CarouselContent>
      {slides.map(({ id, name, image }, index) => (
        <CarouselItem key={id}>
          <Link to="/nfts/$id" params={{ id }} className="block">
            <img
              src={image}
              alt={`${name}, NFT em destaque`}
              width={size}
              height={size}
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={className}
            />
          </Link>
        </CarouselItem>
      ))}
    </CarouselContent>
  )
}

export function slideLabel(index: number) {
  return `Ver destaque ${slides[index]?.name}`
}
