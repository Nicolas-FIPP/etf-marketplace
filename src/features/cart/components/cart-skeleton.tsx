import { Skeleton } from '@/components/ui/skeleton'
import { cart } from './cart.styles'
import { QuoteSkeleton } from './quote-skeleton'

export function CartSkeleton() {
  return (
    <div role="status" aria-label="Carregando carrinho" className={cart.layout()}>
      <div className="mx-1 mt-5 space-y-5 lg:mx-0 lg:mt-10 lg:space-y-3">
        <Skeleton className="h-[100px] lg:h-[70px]" />
        <Skeleton className="h-[100px] lg:h-[70px]" />
        <Skeleton className="h-[100px] lg:h-[70px]" />
      </div>
      <div className={cart.summary({ class: 'lg:h-[388px]' })}>
        <Skeleton className="h-[50px] lg:mt-[76px] lg:h-10" />
        <QuoteSkeleton />
      </div>
    </div>
  )
}
