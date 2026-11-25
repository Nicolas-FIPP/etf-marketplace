import type { UseQueryResult } from '@tanstack/react-query'
import { cn } from 'cn'
import { ErrorMessage } from '@/components/error-message'
import type { NftPage } from '@/contracts/nft'
import { NftCard, NftCardSkeleton } from './nft-card'

const PLACEHOLDERS = Array.from({ length: 9 }, (_, index) => `placeholder-${index}`)
const GRID =
  'grid grid-cols-2 gap-x-4 gap-y-6 max-sm:pb-8 sm:grid-cols-3 lg:gap-x-[34px] lg:gap-y-[72px]'

export function NftGrid({ query }: { query: UseQueryResult<NftPage> }) {
  if (query.isPending) {
    return (
      <div role="status" aria-label="Carregando NFTs" className={GRID}>
        {PLACEHOLDERS.map((key) => (
          <NftCardSkeleton key={key} />
        ))}
      </div>
    )
  }

  if (query.isError) return <ErrorMessage onRetry={query.refetch} />

  if (query.data.items.length === 0) {
    return (
      <p className="py-20 text-center">
        Nenhum NFT encontrado para os filtros escolhidos.
      </p>
    )
  }

  return (
    <ul
      aria-label="NFTs"
      aria-busy={query.isPlaceholderData}
      className={cn(GRID, query.isPlaceholderData && 'opacity-60')}
    >
      {query.data.items.map((nft) => (
        <li key={nft.id} className="max-sm:even:translate-y-8">
          <NftCard nft={nft} />
        </li>
      ))}
    </ul>
  )
}
