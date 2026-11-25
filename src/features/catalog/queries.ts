import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import {
  type NftFilters,
  nftPageSchema,
  nftSchema,
  relatedNftsSchema,
} from '@/contracts/nft'
import { api } from '@/lib/api'

export const nftKeys = {
  all: ['nfts'] as const,
  lists: () => [...nftKeys.all, 'list'] as const,
  list: (filters: NftFilters) => [...nftKeys.lists(), filters] as const,
  detail: (id: string) => [...nftKeys.all, 'detail', id] as const,
  relatedLists: () => [...nftKeys.all, 'related'] as const,
  related: (id: string) => [...nftKeys.relatedLists(), id] as const,
}

export function nftListQuery(filters: NftFilters) {
  return queryOptions({
    queryKey: nftKeys.list(filters),
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/nfts', { params: filters, signal })
      return nftPageSchema.parse(data)
    },
    placeholderData: keepPreviousData,
  })
}

export function nftDetailQuery(id: string) {
  return queryOptions({
    queryKey: nftKeys.detail(id),
    queryFn: async ({ signal }) => {
      const { data } = await api.get(`/nfts/${id}`, { signal })
      return nftSchema.parse(data)
    },
  })
}

export function relatedNftsQuery(id: string) {
  return queryOptions({
    queryKey: nftKeys.related(id),
    queryFn: async ({ signal }) => {
      const { data } = await api.get(`/nfts/${id}/related`, { signal })
      return relatedNftsSchema.parse(data)
    },
  })
}
