import { Link } from '@tanstack/react-router'
import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { Price } from '@/components/price'
import { Skeleton } from '@/components/ui/skeleton'
import type { Nft } from '@/contracts/nft'
import { FavoriteButton } from '@/features/favorites/favorite-button'
import { responsiveImage } from '@/lib/nft-image'
import { nftTransition } from '@/lib/nft-transition'
import { nftCard } from './nft-card.styles'

interface NftCardProps {
  nft: Nft
  showFavorite?: boolean
  priority?: boolean
}

export function NftCard({ nft, showFavorite, priority }: NftCardProps) {
  return (
    <article className="relative">
      <Link to="/nfts/$id" params={{ id: nft.id }} className="group block">
        <div className={nftCard.art()}>
          <img
            {...responsiveImage(nft.image, '(min-width: 64rem) 250px, 45vw')}
            style={nftTransition(nft.id)}
            alt={nft.name}
            width={250}
            height={250}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={nftCard.image()}
          />
          {nft.rare && <span className={nftCard.badge()}>RARO</span>}
        </div>
        <h3 className={nftCard.name()}>{nft.name}</h3>
        <p className={nftCard.price()}>
          <Price value={nft.price} />
          {nft.previousPrice && (
            <s className={nftCard.previousPrice()}>
              <Price value={nft.previousPrice} />
            </s>
          )}
        </p>
      </Link>
      <FavoriteButton
        nftId={nft.id}
        aria-label={`Favoritar ${nft.name}`}
        data-visible={showFavorite}
        className={nftCard.favorite()}
      >
        <HeartIcon className="size-4" />
      </FavoriteButton>
    </article>
  )
}

export function NftCardSkeleton() {
  return (
    <div>
      <Skeleton className="h-[200px] rounded-3xl sm:h-[300px] lg:rounded-none" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-2 h-5 w-1/2" />
    </div>
  )
}
