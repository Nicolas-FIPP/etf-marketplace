import { Link } from '@tanstack/react-router'
import type { Nft } from '@/contracts/nft'
import { useEdition } from '../use-edition'
import { DescriptionTabs } from './description-tabs'
import { Gallery } from './gallery'
import { MobileHero } from './mobile-hero'
import { MobileSheet } from './mobile-sheet'
import { PurchasePanel } from './purchase-panel'
import { RelatedNfts } from './related-nfts'

export function NftDetails({ nft }: { nft: Nft }) {
  const edition = useEdition(nft)

  return (
    <article className="pinned:pb-12">
      <nav
        aria-label="Trilha"
        className="mt-8 mb-3 hidden text-[15px] leading-4 font-bold lg:block"
      >
        <Link to="/">Início</Link> /{' '}
        <Link to="/" hash="catalogo">
          Mercado
        </Link>
      </nav>
      <div className="lg:flex lg:gap-8">
        <Gallery nft={nft} />
        <PurchasePanel nft={nft} edition={edition} />
      </div>
      <MobileHero nft={nft} />
      <MobileSheet nft={nft} edition={edition} />
      <DescriptionTabs nft={nft} />
      <RelatedNfts id={nft.id} title="Mais desta coleção" />
    </article>
  )
}
