import { z } from 'zod'
import { ethSchema, networks } from './nft'
import { addressSchema, collectorSchema, providers } from './wallet'

export const checkoutSchema = collectorSchema.extend({
  username: z.string().trim().min(3, 'Use pelo menos 3 caracteres.'),
  note: z.string().trim().max(500, 'Use até 500 caracteres.'),
})

export const newOrderSchema = checkoutSchema.extend({ quoteId: z.string() })

export const orderItemSchema = z.object({
  id: z.string(),
  nftId: z.string(),
  name: z.string(),
  image: z.string(),
  tokenId: z.string(),
  editionId: z.string(),
  edition: z.string(),
  quantity: z.int().positive(),
  total: ethSchema,
})

export const orderSchema = z.object({
  id: z.string(),
  status: z.enum(['pending', 'confirmed', 'rejected']),
  version: z.int().positive(),
  createdAt: z.iso.datetime(),
  transaction: z.string(),
  network: z.enum(networks),
  provider: z.enum(providers),
  address: addressSchema,
  items: z.array(orderItemSchema),
  subtotal: ethSchema,
  discount: ethSchema,
  networkFee: ethSchema,
  total: ethSchema,
})

export const ordersSchema = z.array(orderSchema)

export type Checkout = z.infer<typeof checkoutSchema>
export type NewOrder = z.infer<typeof newOrderSchema>
export type Order = z.infer<typeof orderSchema>
export type OrderItem = z.infer<typeof orderItemSchema>
