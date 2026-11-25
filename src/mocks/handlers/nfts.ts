import { HttpResponse, http } from 'msw'
import { nftFiltersSchema } from '@/contracts/nft'
import { findNft, listNfts, listRelated } from '../db/nfts'
import { notFound } from './responses'

function readFilters(url: string) {
  const { searchParams } = new URL(url)

  return nftFiltersSchema.parse({
    ...Object.fromEntries(searchParams),
    collections: searchParams.getAll('collections'),
    networks: searchParams.getAll('networks'),
  })
}

export const nftHandlers = [
  http.get('/api/nfts', ({ request }) =>
    HttpResponse.json(listNfts(readFilters(request.url))),
  ),

  http.get<{ id: string }>('/api/nfts/:id', ({ params }) => {
    const nft = findNft(params.id)
    return nft ? HttpResponse.json(nft) : notFound('NFT não encontrado.')
  }),

  http.get<{ id: string }>('/api/nfts/:id/related', ({ params }) => {
    const nft = findNft(params.id)
    return nft ? HttpResponse.json(listRelated(nft)) : notFound('NFT não encontrado.')
  }),
]
