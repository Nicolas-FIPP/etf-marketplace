import { HttpResponse, http } from 'msw'
import { z } from 'zod'
import { couponSchema, newCartItemSchema, quantitySchema } from '@/contracts/cart'
import { networks } from '@/contracts/nft'
import { findItem, findStock, putItem, removeItem, saveCart } from '../db/carts'
import { findCoupon } from '../db/coupons'
import { createQuote, listItems } from '../db/quotes'
import { owned } from './auth'
import {
  expiredCoupon,
  invalid,
  invalidCoupon,
  noContent,
  notFound,
  outOfStock,
} from './responses'

const networkSchema = z.enum(networks).catch('ethereum')

export const cartHandlers = [
  http.get(
    '/api/cart',
    owned(({ owner }) => HttpResponse.json(listItems(owner))),
  ),

  http.get(
    '/api/cart/quote',
    owned(({ owner, request }) => {
      const { searchParams } = new URL(request.url)
      const network = networkSchema.parse(searchParams.get('network'))
      return HttpResponse.json(createQuote(owner, network))
    }),
  ),

  http.post(
    '/api/cart/items',
    owned(async ({ owner, request }) => {
      const item = newCartItemSchema.safeParse(await request.json())
      if (!item.success) return invalid({ quantity: 'Quantidade inválida.' })

      const { nftId, editionId } = item.data
      const current = findItem(owner, `${nftId}:${editionId}`)?.quantity ?? 0
      const quantity = current + item.data.quantity
      const stock = findStock(nftId, editionId)
      if (quantity > stock) return outOfStock(stock)

      putItem(owner, { nftId, editionId, quantity })
      return noContent()
    }),
  ),

  http.patch(
    '/api/cart/items/:id',
    owned(async ({ owner, request, params }) => {
      const item = findItem(owner, params.id as string)
      if (!item) return notFound('Item não encontrado no carrinho.')

      const body = quantitySchema.safeParse(await request.json())
      if (!body.success) return invalid({ quantity: 'Quantidade inválida.' })

      const stock = findStock(item.nftId, item.editionId)
      if (body.data.quantity > stock) return outOfStock(stock)

      putItem(owner, { ...item, ...body.data })
      return noContent()
    }),
  ),

  http.delete(
    '/api/cart/items/:id',
    owned(({ owner, params }) => {
      removeItem(owner, params.id as string)
      return noContent()
    }),
  ),

  http.put(
    '/api/cart/coupon',
    owned(async ({ owner, request }) => {
      const body = couponSchema.safeParse(await request.json())
      const coupon = body.success ? findCoupon(body.data.code) : undefined
      if (!coupon) return invalidCoupon()
      if (coupon.expired) return expiredCoupon()

      saveCart(owner, { coupon: coupon.code })
      return noContent()
    }),
  ),

  http.delete(
    '/api/cart/coupon',
    owned(({ owner }) => {
      saveCart(owner, { coupon: null })
      return noContent()
    }),
  ),
]
