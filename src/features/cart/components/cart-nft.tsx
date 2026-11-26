import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { CartItem } from '@/contracts/cart'
import type { Edition } from '@/contracts/nft'
import { thumbnail } from '@/lib/nft-image'
import { cart } from './cart.styles'
import { StockWarning } from './stock-warning'

interface CartNftProps {
  item: CartItem
  edition?: Edition
  children: ReactNode
}

export function CartNft({ item, edition, children }: CartNftProps) {
  const { nft, quantity } = item

  return (
    <Link
      to="/nfts/$id"
      params={{ id: nft.id }}
      className="flex min-w-0 items-center gap-[9px] lg:gap-4"
    >
      <img src={thumbnail(nft.image)} alt={nft.name} className={cart.artwork()} />
      <div className="min-w-0">
        <h2 className={cart.name()}>{nft.name}</h2>
        <p className={cart.token()}>
          <span className="lg:hidden">Edição: {edition?.name}</span>
          <span className="hidden lg:inline">
            ID do token: {nft.tokenId} · {edition?.name}
          </span>
        </p>
        <StockWarning quantity={quantity} available={edition?.available ?? 0} />
        {children}
      </div>
    </Link>
  )
}
