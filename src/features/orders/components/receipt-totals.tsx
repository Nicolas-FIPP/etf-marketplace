import Big from 'big.js'
import { Price } from '@/components/price'
import type { Order } from '@/contracts/order'
import { formatEth } from '@/lib/format'

export function ReceiptTotals({ order }: { order: Order }) {
  const discounted = Big(order.discount).gt(0)

  return (
    <dl className="mt-3 space-y-3 border-b border-primary/30 pb-3 sm:pl-[169px] [&>div]:flex [&>div]:justify-between">
      {discounted && (
        <div className="text-[15px] leading-5">
          <dt>Desconto</dt>
          <dd>(-) {formatEth(order.discount)}</dd>
        </div>
      )}
      <div className="text-[15px] leading-5">
        <dt>Taxa de rede</dt>
        <dd>
          <Price value={order.networkFee} className="text-lg leading-5" />
        </dd>
      </div>
      <div className="leading-4 font-bold">
        <dt>Total</dt>
        <dd>
          <Price value={order.total} className="text-lg leading-4 text-highlight" />
        </dd>
      </div>
    </dl>
  )
}
