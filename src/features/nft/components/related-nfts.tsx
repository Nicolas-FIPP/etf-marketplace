import { useQuery } from '@tanstack/react-query'
import { chunk } from 'es-toolkit'
import { useState } from 'react'
import { relatedNftsQuery } from '@/features/catalog/queries'
import { RelatedCard } from './related-card'

const PAGE_SIZE = 5

interface RelatedNftsProps {
  id: string
  title: string
}

export function RelatedNfts({ id, title }: RelatedNftsProps) {
  const { data: related = [] } = useQuery(relatedNftsQuery(id))
  const [page, setPage] = useState(0)
  const pages = chunk(related, PAGE_SIZE)

  if (related.length === 0) return null

  return (
    <section className="mt-24 hidden lg:block">
      <h2 className="border-b border-secondary pb-3 text-section text-highlight">
        {title}
      </h2>
      <ul key={page} className="mt-8 grid animate-rise grid-cols-5 gap-[26px]">
        {pages[page]?.map((nft) => (
          <li key={nft.id}>
            <RelatedCard nft={nft} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center gap-2">
        {pages.map(([first], index) => (
          <button
            key={first?.id}
            type="button"
            aria-label={`Grupo ${index + 1}`}
            aria-pressed={index === page}
            onClick={() => setPage(index)}
            className="size-3 rounded-full border border-primary aria-pressed:bg-primary"
          />
        ))}
      </div>
    </section>
  )
}
