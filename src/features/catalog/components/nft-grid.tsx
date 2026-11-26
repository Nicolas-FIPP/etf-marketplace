import type { UseQueryResult } from '@tanstack/react-query'
import { range } from 'es-toolkit'
import { tv } from 'tailwind-variants/lite'
import { ErrorMessage } from '@/components/error-message'
import type { NftPage } from '@/contracts/nft'
import { NftCard, NftCardSkeleton } from './nft-card'

const SKELETONS = 9
const ABOVE_THE_FOLD = 3

const grid = tv({
  base: ['nft-grid transition-opacity duration-300 max-sm:pb-8', 'aria-busy:opacity-60'],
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
      {query.data.items.map((nft, index) => (
        <li
          key={nft.id}
          style={{ animationDelay: `${index * 40}ms` }}
          className="animate-rise max-sm:even:translate-y-8"
        >
          <NftCard nft={nft} priority={index < ABOVE_THE_FOLD} />
        </li>
      ))}
    </ul>
  )
}
