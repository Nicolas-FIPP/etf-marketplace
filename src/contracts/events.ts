import { z } from 'zod'
import { nftSchema } from './nft'

export const nftUpdatedSchema = z.object({
  id: z.string(),
  resourceId: z.string(),
  version: z.int().positive(),
  data: nftSchema,
})

export type NftUpdated = z.infer<typeof nftUpdatedSchema>

export interface ServerEvents {
  'nft.updated': (event: NftUpdated) => void
}
