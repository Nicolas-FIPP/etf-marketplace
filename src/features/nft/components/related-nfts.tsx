import { useQuery } from '@tanstack/react-query'
import { cn } from 'cn'
import { useMemo } from 'react'
import {
  autoplay,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from '@/components/ui/carousel'
import { relatedNftsQuery } from '@/features/catalog/queries'
import { RelatedCard } from './related-card'

const SLIDE_DELAY = 4000

interface RelatedNftsProps {
  id: string
  title: string
  className?: string
}

export function RelatedNfts({ id, title, className }: RelatedNftsProps) {
  const { data: related = [] } = useQuery(relatedNftsQuery(id))
  const plugins = useMemo(() => [autoplay(SLIDE_DELAY)], [])

  if (related.length === 0) return null

  return (
    <Carousel
      aria-label={title}
      opts={{ align: 'start', slidesToScroll: 'auto', loop: true }}
      plugins={plugins}
      className={cn('reveal mt-16 lg:mt-24', className)}
    >
      <h2 className="border-b border-secondary pb-3 text-section text-highlight">
        {title}
      </h2>
      <CarouselContent className="-ml-4 pt-8 lg:-ml-[26px]">
        {related.map((nft) => (
          <CarouselItem
            key={nft.id}
            className="basis-1/2 pl-4 md:basis-1/3 lg:basis-1/5 lg:pl-[26px]"
          >
            <RelatedCard nft={nft} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots
        label={(index) => `Grupo ${index + 1}`}
        className="mt-7 justify-center"
        dotClassName="size-3"
      />
    </Carousel>
  )
}
