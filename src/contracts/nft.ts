import { z } from 'zod'

export const collections = [
  'digital-art',
  'photography',
  'music',
  '3d-art',
  'collectibles',
  'generative',
  'gaming',
  'signatures',
  'utility',
] as const

export const networks = ['ethereum', 'polygon', 'solana'] as const
export const sortOptions = ['recent', 'price-asc', 'price-desc'] as const
export const tabs = ['all', 'new', 'trending'] as const

export const ethSchema = z.string().regex(/^\d+(\.\d{1,18})?$/)

export const editionSchema = z.object({
  id: z.string(),
  name: z.string(),
  available: z.int().nonnegative(),
})

export const nftSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  creator: z.string(),
  series: z.string(),
  tokenId: z.string(),
  contract: z.string(),
  attributes: z.array(z.string()),
  rating: z.number().min(0).max(5),
  reviews: z.int().nonnegative(),
  image: z.string(),
  gallery: z.array(z.object({ id: z.string(), src: z.string() })),
  defaultEdition: z.string(),
  collection: z.enum(collections),
  network: z.enum(networks),
  price: ethSchema,
  previousPrice: ethSchema.nullable(),
  trending: z.boolean(),
  rare: z.boolean(),
  listedAt: z.iso.datetime(),
  editions: z.array(editionSchema),
  version: z.int().positive(),
})

export const nftFiltersSchema = z.object({
  search: z.coerce.string().optional().catch(undefined),
  collections: z.array(z.enum(collections)).optional().catch(undefined),
  networks: z.array(z.enum(networks)).optional().catch(undefined),
  minPrice: z.coerce.string().pipe(ethSchema).optional().catch(undefined),
  maxPrice: z.coerce.string().pipe(ethSchema).optional().catch(undefined),
  tab: z.enum(tabs).default('all').catch('all'),
  sort: z.enum(sortOptions).default('recent').catch('recent'),
  page: z.coerce.number().int().positive().default(1).catch(1),
})

export const relatedNftsSchema = z.array(nftSchema)

export const nftPageSchema = z.object({
  items: z.array(nftSchema),
  page: z.int().positive(),
  totalPages: z.int().positive(),
  total: z.int().nonnegative(),
  facets: z.object({
    collections: z.record(z.enum(collections), z.int()),
    networks: z.record(z.enum(networks), z.int()),
    price: z.object({ min: ethSchema, max: ethSchema }),
  }),
})

export type Collection = (typeof collections)[number]
export type Network = (typeof networks)[number]
export type Nft = z.infer<typeof nftSchema>
export type NftFilters = z.infer<typeof nftFiltersSchema>
export type NftPage = z.infer<typeof nftPageSchema>
export type Edition = z.infer<typeof editionSchema>
