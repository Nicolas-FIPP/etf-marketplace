import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { isAxiosError } from 'axios'
import { ErrorMessage } from '@/components/error-message'
import { NotFound } from '@/components/not-found'
import { Skeleton } from '@/components/ui/skeleton'
import { nftDetailQuery } from '@/features/catalog/queries'

export const Route = createFileRoute('/nfts/$id')({
  component: NftPage,
})

function NftPage() {
  const { id } = Route.useParams()
  const { data: nft, error, refetch } = useQuery(nftDetailQuery(id))

  if (isAxiosError(error) && error.response?.status === 404) {
    return <NotFound title="NFT não encontrado" />
  }
  if (error) return <ErrorMessage onRetry={refetch} />
  if (!nft) return <Skeleton className="mt-10 h-96" />

  return (
    <section className="grid gap-10 py-10 md:grid-cols-2">
      <img src={nft.image} alt={nft.name} className="aspect-square rounded-art" />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{nft.name}</h1>
        <p className="text-xl font-bold text-highlight">{nft.price} ETH</p>
        <p className="text-muted-foreground">{nft.description}</p>
      </div>
    </section>
  )
}
