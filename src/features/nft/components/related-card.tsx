import { Link } from '@tanstack/react-router'
import { Price } from '@/components/price'
import type { Nft } from '@/contracts/nft'
import { thumbnail } from '@/lib/nft-image'
import { nftTransition } from '@/lib/nft-transition'

export function RelatedCard({ nft }: { nft: Nft }) {
  return (
    <Link to="/nfts/$id" params={{ id: nft.id }} className="block">
      <div className="zoom-image grid h-[255px] place-items-center bg-card p-1">
        <img
          src={thumbnail(nft.image)}
          style={nftTransition(nft.id)}
          alt={nft.name}
          width={212}
          height={212}
          loading="lazy"
          className="w-full rounded-2xl"
        />
      </div>
      <h3 className="mt-3 truncate text-[15px] leading-5">{nft.name}</h3>
      <p className="text-base leading-4 font-bold text-highlight">
        <Price value={nft.price} />
      </p>
    </Link>
  )
}
