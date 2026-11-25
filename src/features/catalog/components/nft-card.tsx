import { Link } from '@tanstack/react-router'
import { Price } from '@/components/price'
import { Skeleton } from '@/components/ui/skeleton'
import type { Nft } from '@/contracts/nft'
import { nftCard } from './nft-card.styles'

export function NftCard({ nft }: { nft: Nft }) {
  return (
    <Link to="/nfts/$id" params={{ id: nft.id }} className="block">
      <div className={nftCard.art()}>
        <img
          src={nft.image}
          alt={nft.name}
          width={250}
          height={250}
          className="aspect-square w-full max-w-[250px] rounded-2xl"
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
