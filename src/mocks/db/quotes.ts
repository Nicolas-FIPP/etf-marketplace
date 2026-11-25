import Big from 'big.js'
import type { CartItem, Quote } from '@/contracts/cart'
import { findCart, findStock } from './carts'
import { findCoupon } from './coupons'
import { findNft } from './nfts'

const NETWORK_FEE = '0.016'

export function listItems(owner: string): CartItem[] {
  return findCart(owner).items.flatMap(({ nftId, ...item }) => {
    const nft = findNft(nftId)
    return nft ? [{ ...item, nft }] : []
  })
}

function sumPrices(items: CartItem[]) {
  return items.reduce(
    (total, { nft, quantity }) => total.plus(Big(nft.price).times(quantity)),
    Big(0),
  )
}

export function createQuote(owner: string): Quote {
  const items = listItems(owner)
  const coupon = findCoupon(findCart(owner).coupon)
  const activeCoupon = coupon?.expired ? undefined : coupon
  const subtotal = sumPrices(items)
  const discount = subtotal.times(activeCoupon?.rate ?? 0)
  const networkFee = Big(items.length > 0 ? NETWORK_FEE : 0)

  return {
    coupon: activeCoupon?.code ?? null,
    subtotal: subtotal.toFixed(),
    discount: discount.toFixed(),
    networkFee: networkFee.toFixed(),
    total: subtotal.minus(discount).plus(networkFee).toFixed(),
    available:
      items.length > 0 &&
      items.every(
        ({ nft, editionId, quantity }) => quantity <= findStock(nft.id, editionId),
      ),
  }
}
