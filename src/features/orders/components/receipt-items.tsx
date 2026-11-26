import { Price } from '@/components/price'
import type { OrderItem } from '@/contracts/order'
import { thumbnail } from '@/lib/nft-image'
import { receipt } from './receipt.styles'

export function ReceiptItems({ items }: { items: OrderItem[] }) {
  return (
    <section>
      <h2 className="mb-3 text-label">Detalhes da transação</h2>
      <div
        className={receipt.row({ class: 'border-b border-primary/30 pb-3 leading-4' })}
      >
        <span className="font-bold">NFTs</span>
        <span className="font-bold">Edições</span>
        <span className="text-right">Subtotal</span>
      </div>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.id} className={receipt.row()}>
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={thumbnail(item.image)}
                alt=""
                className="size-12 rounded-md sm:size-[70px]"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-medium sm:truncate sm:text-base sm:leading-[22px]">
                  {item.name}
                </h3>
                <p className="truncate text-sm max-sm:hidden leading-[22px] text-subtle">
                  ID do token: {item.tokenId}
                </p>
              </div>
            </div>
            <span className="text-sm text-muted-foreground">(x {item.quantity})</span>
            <Price
              value={item.total}
              className="text-right text-lg font-bold whitespace-nowrap text-highlight"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
