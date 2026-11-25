import { z } from 'zod'
import { ethSchema, nftSchema } from './nft'

export const cartItemSchema = z.object({
  id: z.string(),
  nft: nftSchema,
  editionId: z.string(),
  quantity: z.int().positive(),
})

export const cartSchema = z.array(cartItemSchema)

export const newCartItemSchema = z.object({
  nftId: z.string(),
  editionId: z.string(),
  quantity: z.int().positive(),
})

export const quantitySchema = z.object({ quantity: z.int().positive() })

export const couponSchema = z.object({
  code: z.string().trim().toUpperCase().min(1, 'Informe um código promocional.'),
})

export const quoteSchema = z.object({
  id: z.string(),
  checkoutId: z.string(),
  coupon: z.string().nullable(),
  subtotal: ethSchema,
  discount: ethSchema,
  networkFee: ethSchema,
  total: ethSchema,
  available: z.boolean(),
})

export type CartItem = z.infer<typeof cartItemSchema>
export type NewCartItem = z.infer<typeof newCartItemSchema>
export type Quote = z.infer<typeof quoteSchema>
export type Coupon = z.infer<typeof couponSchema>
