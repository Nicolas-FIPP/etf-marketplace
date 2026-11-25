import { isPast } from 'date-fns'
import coupons from './coupons.json'

export function findCoupon(code: string | null) {
  const coupon = coupons.find((candidate) => candidate.code === code)
  return coupon && { ...coupon, expired: isPast(coupon.expiresAt) }
}
