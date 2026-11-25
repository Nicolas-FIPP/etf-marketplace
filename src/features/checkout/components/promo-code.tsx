import { useState } from 'react'
import { CouponField } from '@/features/cart/components/coupon-field'

export function PromoCode({ coupon }: { coupon: string | null }) {
  const [open, setOpen] = useState(false)

  if (open || coupon) {
    return (
      <div className="mt-3 hidden lg:block">
        <CouponField coupon={coupon} />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="mx-auto mt-3 hidden text-sm leading-4 lg:block"
    >
      Tem um código promocional? Aplique aqui
    </button>
  )
}
