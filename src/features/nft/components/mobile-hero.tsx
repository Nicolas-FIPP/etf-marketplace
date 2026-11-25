import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import HeartIcon from '@/assets/icons/heart-outline.svg?react'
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
      <img
        src={nft.image}
        style={nftTransition(nft.id)}
        alt={nft.name}
        className="mx-auto mt-2 aspect-square w-full max-w-[460px] rounded-t-3xl"
      />
    </div>
  )
}
