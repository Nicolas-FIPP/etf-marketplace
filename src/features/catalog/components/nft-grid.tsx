import type { UseQueryResult } from '@tanstack/react-query'
import { range } from 'es-toolkit'
import { tv } from 'tailwind-variants/lite'
import { ErrorMessage } from '@/components/error-message'
import type { NftPage } from '@/contracts/nft'
import { NftCard, NftCardSkeleton } from './nft-card'

const SKELETONS = 9

const grid = tv({
  base: [
    'grid grid-cols-2 gap-x-4 gap-y-6 max-sm:pb-8',
    'sm:grid-cols-3 lg:gap-x-[34px] lg:gap-y-[72px]',
    'aria-busy:opacity-60',
  ],
})

export function NftGrid({ query }: { query: UseQueryResult<NftPage> }) {
  if (query.isPending) {
    return (
      <div role="status" aria-label="Carregando NFTs" className={grid()}>
        {range(SKELETONS).map((index) => (
          <NftCardSkeleton key={index} />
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
    <ul aria-label="NFTs" aria-busy={query.isPlaceholderData} className={grid()}>
      {query.data.items.map((nft) => (
        <li key={nft.id} className="max-sm:even:translate-y-8">
          <NftCard nft={nft} />
        </li>
      ))}
    </ul>
  )
}
