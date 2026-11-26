import { ErrorMessage } from '@/components/error-message'
import { RelatedNfts } from '@/features/nft/components/related-nfts'
import { useCartItems } from '../queries'
import { cart } from './cart.styles'
import { CartSkeleton } from './cart-skeleton'
import { CartSummary } from './cart-summary'
import { CartTable } from './cart-table'
import { EmptyCart } from './empty-cart'

export function Cart() {
  const { data: items, isError, refetch } = useCartItems()

  if (!items) return isError ? <ErrorMessage onRetry={refetch} /> : <CartSkeleton />

  const [first] = items
  if (!first) return <EmptyCart />

  return (
    <>
      <div className={cart.layout()}>
        <CartTable items={items} />
        <CartSummary />
      </div>
      <RelatedNfts
        id={first.nft.id}
        title="Colecionadores também viram"
        className="max-lg:hidden"
      />
    </>
  )
}
