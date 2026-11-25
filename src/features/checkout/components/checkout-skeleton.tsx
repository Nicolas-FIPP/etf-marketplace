import { Skeleton } from '@/components/ui/skeleton'
import { checkout } from './checkout.styles'

export function CheckoutSkeleton() {
  return (
    <div role="status" aria-label="Carregando pagamento" className={checkout.layout()}>
      <Skeleton className="mt-6 h-[206px] lg:mt-0 lg:h-[660px]" />
      <Skeleton className="mt-6 h-[260px] lg:mt-0 lg:h-[777px]" />
    </div>
  )
}
