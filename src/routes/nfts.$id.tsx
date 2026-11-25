import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { HttpStatusCode, isAxiosError } from 'axios'
import { ErrorMessage } from '@/components/error-message'
import { NotFound } from '@/components/not-found'
import { nftDetailQuery } from '@/features/catalog/queries'
import { NftDetails } from '@/features/nft/components/nft-details'
import { NftDetailsSkeleton } from '@/features/nft/components/nft-details-skeleton'

import { queryClient } from '@/lib/query-client'

export const Route = createFileRoute('/nfts/$id')({
  loader: ({ params }) => {
    queryClient.prefetchQuery(nftDetailQuery(params.id))
  },
  component: NftPage,
})

function NftPage() {
  const { id } = Route.useParams()
  const { data: nft, error, refetch } = useQuery(nftDetailQuery(id))

  if (nft) return <NftDetails key={id} nft={nft} />
  if (isAxiosError(error) && error.response?.status === HttpStatusCode.NotFound) {
    return <NotFound title="NFT não encontrado" />
  }
  if (error) return <ErrorMessage onRetry={refetch} />

  return <NftDetailsSkeleton />
}
