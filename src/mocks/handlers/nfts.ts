import { HttpResponse, http } from 'msw'
import type { ApiError } from '@/contracts/error'
import { nftFiltersSchema } from '@/contracts/nft'
import { findNft, listNfts } from '../db/nfts'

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
    if (nft) return HttpResponse.json(nft)

    const error: ApiError = { code: 'not_found', message: 'NFT não encontrado.' }
    return HttpResponse.json(error, { status: 404 })
  }),
]
