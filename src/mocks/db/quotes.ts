import Big from 'big.js'
import type { CartItem, Quote } from '@/contracts/cart'
import type { Network } from '@/contracts/nft'
import { findCart, findStock } from './carts'
import { findCoupon } from './coupons'
import { findNft } from './nfts'

const networkFees: Record<Network, string> = {
  ethereum: '0.016',
  polygon: '0.004',
  solana: '0.002',
}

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

export function createQuote(owner: string, network: Network): Quote {
  const items = listItems(owner)
  const coupon = findCoupon(findCart(owner).coupon)
  const activeCoupon = coupon?.expired ? undefined : coupon
  const subtotal = sumPrices(items)
  const discount = subtotal.times(activeCoupon?.rate ?? 0)
  const networkFee = Big(items.length > 0 ? networkFees[network] : 0)

  const revision = items.map(({ id, nft, quantity }) => [id, nft.version, quantity])

  return {
    id: JSON.stringify([revision, activeCoupon?.code, network]),
    checkoutId: findCart(owner).checkoutId,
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
