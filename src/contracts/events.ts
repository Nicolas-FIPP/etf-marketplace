import { z } from 'zod'
import { nftSchema } from './nft'
import { orderSchema } from './order'

export const nftUpdatedSchema = z.object({
  id: z.string(),
  resourceId: z.string(),
  version: z.int().positive(),
  data: nftSchema,
})

export const orderUpdatedSchema = nftUpdatedSchema.extend({ data: orderSchema })

export type OrderUpdated = z.infer<typeof orderUpdatedSchema>
export type NftUpdated = z.infer<typeof nftUpdatedSchema>

export interface ServerEvents {
  'nft.updated': (event: NftUpdated) => void
  'order.updated': (event: OrderUpdated) => void
}

export interface ClientEvents {
  'session.start': (token: string) => void
}
