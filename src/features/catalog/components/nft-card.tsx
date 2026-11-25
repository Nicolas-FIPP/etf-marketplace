import { Link } from '@tanstack/react-router'
import { Skeleton } from '@/components/ui/skeleton'
import type { Nft } from '@/contracts/nft'

export function NftCard({ nft }: { nft: Nft }) {
  return (
    <Link
      to="/nfts/$id"
      params={{ id: nft.id }}
      className="group block rounded-3xl lg:rounded-none"
    >
      <div className="grid h-[200px] place-items-center rounded-3xl bg-card p-1 sm:h-[300px] lg:rounded-none">
        <img
          src={nft.image}
          alt={nft.name}
          width={250}
          height={250}
          className="aspect-square w-full max-w-[250px] rounded-art transition-transform group-hover:scale-[1.02]"
        />
      </div>
      <h3 className="mt-2 truncate px-2 text-[15px] lg:mt-3 lg:px-0 lg:text-base">
        {nft.name}
      </h3>
      <p className="px-2 text-base font-bold text-highlight lg:mt-1 lg:px-0 lg:text-lg">
        {nft.price} ETH
        {nft.previousPrice && (
          <s className="ml-3 font-normal text-subtle">{nft.previousPrice} ETH</s>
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
