import { Price } from '@/components/price'
import type { CartItem, Quote } from '@/contracts/cart'
import { QuoteSkeleton } from '@/features/cart/components/quote-skeleton'
import { QuoteTotals } from '@/features/cart/components/quote-totals'
import { checkout } from './checkout.styles'
import { OrderItems } from './order-items'
import { PromoCode } from './promo-code'

interface OrderSummaryProps {
  items: CartItem[]
  quote?: Quote
  updating: boolean
}

export function OrderSummary({ items, quote, updating }: OrderSummaryProps) {
  return (
    <section aria-label="Seus NFTs">
      <h2 className="hidden text-section lg:block">Seus NFTs</h2>
      <OrderItems items={items} />
      <PromoCode coupon={quote?.coupon ?? null} />
      <div className={checkout.total({ class: 'max-lg:hidden' })}>
        {quote ? <QuoteTotals quote={quote} updating={updating} /> : <QuoteSkeleton />}
      </div>
      <p className="mt-4 flex justify-end gap-7 font-bold lg:hidden">
        Total:
        {quote && (
          <Price value={quote.total} className="text-lg leading-6 text-highlight" />
        )}
      </p>
    </section>
  )
}
