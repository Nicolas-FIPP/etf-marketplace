import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from '@/components/ui/carousel'
import type { Nft } from '@/contracts/nft'
import { FavoriteButton } from '@/features/favorites/favorite-button'
import { nftTransition } from '@/lib/nft-transition'

export function MobileHero({ nft }: { nft: Nft }) {
  return (
    <div className="-mx-6 bg-accent/45 px-7 pt-6 lg:hidden">
      <div className="flex justify-between">
        <Link
          to="/"
          aria-label="Voltar"
          className="circle size-[35px] border bg-secondary/40"
        >
          <ChevronLeft className="size-5 text-muted-foreground" />
        </Link>
        <FavoriteButton
          nftId={nft.id}
          aria-label="Favoritar"
          className="circle size-[35px] border bg-secondary/40 text-primary"
        >
          <HeartIcon className="size-4" />
        </FavoriteButton>
      </div>
      <Carousel aria-label="Galeria" className="mx-auto mt-2 max-w-[460px]">
        <CarouselContent className="rounded-t-3xl">
          {nft.gallery.map(({ id, src }, index) => (
            <CarouselItem key={id}>
              <img
                src={src}
                style={index === 0 ? nftTransition(nft.id) : undefined}
                alt={`${nft.name}, imagem ${index + 1} de ${nft.gallery.length}`}
                width={460}
                height={460}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="aspect-square w-full rounded-t-3xl"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselDots
          label={(index) => `Imagem ${index + 1}`}
          className="absolute inset-x-0 bottom-[52px] justify-center"
          dotClassName="size-[7px]"
        />
      </Carousel>
    </div>
  )
}
