import { AppliedCoupon } from './applied-coupon'
import { CouponForm } from './coupon-form'

export function CouponField({ coupon }: { coupon: string | null }) {
  return (
    <div className="lg:mt-6">
      <h3 className="mb-2 hidden text-sm leading-4 font-bold lg:block">
        Código promocional
      </h3>
      {coupon ? <AppliedCoupon code={coupon} /> : <CouponForm />}
    </div>
  )
}
