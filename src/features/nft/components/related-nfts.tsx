import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { Nft } from '@/contracts/nft'
import { relatedNftsQuery } from '@/features/catalog/queries'

const PAGE_SIZE = 5

export function RelatedNfts({ id }: { id: string }) {
  const { data: related = [] } = useQuery(relatedNftsQuery(id))
  const [page, setPage] = useState(0)
  const pages = Array.from(
    { length: Math.ceil(related.length / PAGE_SIZE) },
    (_, index) => index,
  )
  const start = page * PAGE_SIZE

  if (related.length === 0) return null

  return (
    <section className="mt-24 hidden lg:block">
      <h2 className="border-b border-secondary pb-3 text-[17px] leading-4 font-bold text-highlight">
        Mais desta coleção
      </h2>
      <ul className="mt-8 grid grid-cols-5 gap-[26px]">
        {related.slice(start, start + PAGE_SIZE).map((nft) => (
          <li key={nft.id}>
            <RelatedCard nft={nft} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center gap-2">
        {pages.map((index) => (
          <button
            key={index}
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

function RelatedCard({ nft }: { nft: Nft }) {
  return (
    <Link to="/nfts/$id" params={{ id: nft.id }} className="block">
      <div className="grid h-[255px] place-items-center bg-card p-1">
        <img
          src={nft.image}
          alt={nft.name}
          loading="lazy"
          className="w-full rounded-2xl"
        />
      </div>
      <h3 className="mt-3 truncate text-[15px] leading-5">{nft.name}</h3>
      <p className="text-base leading-4 font-bold text-highlight">{nft.price} ETH</p>
    </Link>
  )
}
