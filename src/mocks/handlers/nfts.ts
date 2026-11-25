import { HttpStatusCode } from 'axios'
import { HttpResponse, http } from 'msw'
import type { ApiError } from '@/contracts/error'
import { nftFiltersSchema } from '@/contracts/nft'
import { findNft, listNfts, listRelated } from '../db/nfts'

function readFilters(url: string) {
  const { searchParams } = new URL(url)

  return nftFiltersSchema.parse({
    ...Object.fromEntries(searchParams),
    collections: searchParams.getAll('collections'),
    networks: searchParams.getAll('networks'),
  })
}

function notFound() {
  const error: ApiError = { code: 'not_found', message: 'NFT não encontrado.' }
  return HttpResponse.json(error, { status: HttpStatusCode.NotFound })
}

export const nftHandlers = [
  http.get('/api/nfts', ({ request }) =>
    HttpResponse.json(listNfts(readFilters(request.url))),
  ),

  http.get<{ id: string }>('/api/nfts/:id', ({ params }) => {
    const nft = findNft(params.id)
    return nft ? HttpResponse.json(nft) : notFound()
  }),

  http.get<{ id: string }>('/api/nfts/:id/related', ({ params }) => {
    const nft = findNft(params.id)
    return nft ? HttpResponse.json(listRelated(nft)) : notFound()
  }),
]
