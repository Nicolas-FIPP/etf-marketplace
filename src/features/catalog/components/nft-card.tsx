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
      <div className="relative grid h-[200px] place-items-center rounded-3xl bg-card p-1 sm:h-[300px] lg:rounded-none">
        <img
          src={nft.image}
          alt={nft.name}
          width={250}
          height={250}
          className="aspect-square w-full max-w-[250px] rounded-2xl"
        />
        {nft.rare && (
          <span className="absolute top-4 left-0 w-[68px] bg-primary px-2 py-1.5 text-sm font-medium text-primary-foreground lg:hidden">
            RARO
          </span>
        )}
      </div>
      <h3 className="mt-2 truncate px-2 text-[15px] leading-5 lg:mt-3 lg:px-0 lg:text-base lg:leading-4">
        {nft.name}
      </h3>
      <p className="px-2 text-base leading-4 font-bold text-highlight lg:mt-3 lg:px-0 lg:text-lg lg:leading-4">
        {nft.price} ETH
        {nft.previousPrice && (
          <s className="ml-3 font-normal whitespace-nowrap text-subtle no-underline max-sm:hidden">
            {nft.previousPrice} ETH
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
