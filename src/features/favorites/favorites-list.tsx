import { useAutoAnimate } from '@formkit/auto-animate/react'
import { Link } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { Button } from '@/components/ui/button'
import { NftCard, NftCardSkeleton } from '@/features/catalog/components/nft-card'
import { useFavoriteNfts } from './queries'

export function FavoritesList() {
  const { data: nfts, isPending, isError, refetch } = useFavoriteNfts()
  const [list] = useAutoAnimate()

  if (isError) return <ErrorMessage onRetry={refetch} />
  if (isPending) {
    return (
      <div role="status" aria-label="Carregando favoritos" className="nft-grid mt-8">
        <NftCardSkeleton />
        <NftCardSkeleton />
        <NftCardSkeleton />
      </div>
    )
  }
  if (nfts.length === 0) return <EmptyFavorites />

  return (
    <ul ref={list} aria-label="Favoritos" className="nft-grid mt-8">
      {nfts.map((nft) => (
        <li key={nft.id}>
          <NftCard nft={nft} showFavorite />
        </li>
      ))}
    </ul>
  )
}

function EmptyFavorites() {
  return (
    <div className="grid justify-items-center gap-6 py-20 text-center">
      <p>Você ainda não favoritou nenhum NFT.</p>
      <Button asChild>
        <Link to="/" hash="catalogo">
          Explorar NFTs
        </Link>
      </Button>
    </div>
  )
}
