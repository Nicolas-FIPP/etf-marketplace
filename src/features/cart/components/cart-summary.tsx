import { Link } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { useQuote } from '../queries'
import { cart } from './cart.styles'
import { CheckoutButton } from './checkout-button'
import { CouponField } from './coupon-field'
import { QuoteSkeleton } from './quote-skeleton'
import { QuoteTotals } from './quote-totals'

export function CartSummary() {
  const { data: quote, isError, isFetching, refetch } = useQuote()

  return (
    <aside aria-label="Resumo" className={cart.summary()}>
      <h2 className="hidden border-b border-primary/30 pb-3 text-subtitle leading-4 lg:block">
        Resumo da carteira
      </h2>
      <CouponField coupon={quote?.coupon ?? null} />
      {quote && <QuoteTotals quote={quote} updating={isFetching} />}
      {!quote && isError && <ErrorMessage onRetry={refetch} />}
      {!quote && !isError && <QuoteSkeleton />}
      <CheckoutButton available={Boolean(quote?.available) && !isFetching} />
      <Link
        to="/"
        hash="catalogo"
        className="mt-3 hidden text-center text-[15px] leading-5 text-highlight lg:block"
      >
        Continuar explorando
      </Link>
    </aside>
  )
}
