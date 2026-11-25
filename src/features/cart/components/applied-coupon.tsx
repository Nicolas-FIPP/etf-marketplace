import { Button } from '@/components/ui/button'
import { useRemoveCoupon } from '../mutations'
import { cart } from './cart.styles'

export function AppliedCoupon({ code }: { code: string }) {
  const { mutate, isPending } = useRemoveCoupon()

  return (
    <div className="relative">
      <p
        className={cart.couponInput({ class: 'flex items-center border text-highlight' })}
      >
        {code}
      </p>
      <Button
        variant="gradient"
        disabled={isPending}
        onClick={() => mutate()}
        className={cart.couponButton()}
      >
        Remover
      </Button>
    </div>
  )
}
