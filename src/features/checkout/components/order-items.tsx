import Big from 'big.js'
import { Price } from '@/components/price'
import type { CartItem } from '@/contracts/cart'
import { thumbnail } from '@/lib/nft-image'

export function OrderItems({ items }: { items: CartItem[] }) {
  return (
    <div className="hidden lg:block">
      <div className="mt-2.5 flex justify-between border-b border-primary/30 pb-3 leading-4 font-medium">
        <span className="font-bold">NFTs</span>
        <span>Subtotal</span>
      </div>
      <ul className="mt-3 space-y-3">
        {items.map(({ id, nft, quantity }) => (
          <li key={id} className="flex items-center gap-[5px] bg-card pr-2.5 pl-1">
            <img src={thumbnail(nft.image)} alt="" className="size-[70px] rounded-md" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base leading-[22px] font-medium">
                {nft.name}
              </h3>
              <p className="truncate text-sm leading-[22px] text-subtle">
                ID do token: {nft.tokenId}
              </p>
            </div>
            <span className="text-sm text-muted-foreground">(x {quantity})</span>
            <Price
              value={Big(nft.price).times(quantity).toFixed()}
              className="text-lg font-bold whitespace-nowrap text-highlight"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
