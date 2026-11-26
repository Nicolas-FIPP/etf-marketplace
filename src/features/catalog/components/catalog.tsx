import { useQuery } from '@tanstack/react-query'
import { nftListQuery } from '../queries'
import { useCatalogFilters } from '../use-catalog-filters'
import { FeaturedBanner } from './featured-banner'
import { FilterSheet } from './filter-sheet'
import { Filters } from './filters'
import { NftGrid } from './nft-grid'
import { Pagination } from './pagination'
import { SearchForm } from './search-form'
import { Toolbar } from './toolbar'

export function Catalog() {
  const { filters } = useCatalogFilters()
  const query = useQuery(nftListQuery(filters))

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-titulo"
      className="scroll-mt-24 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[310px_minmax(0,1fr)] xl:gap-12"
    >
      <h2 id="catalogo-titulo" className="sr-only">
        Catálogo
      </h2>
      <div className="absolute inset-x-6 top-10 flex gap-2 lg:hidden">
        <SearchForm className="h-[45px] flex-1" />
        <FilterSheet facets={query.data?.facets} />
      </div>
      <aside className="hidden space-y-6 lg:block">
        <Filters facets={query.data?.facets} />
        <FeaturedBanner />
      </aside>
      <div className="space-y-4 lg:space-y-8">
        <Toolbar />
        <NftGrid query={query} />
        {query.data && (
          <Pagination page={query.data.page} totalPages={query.data.totalPages} />
        )}
      </div>
    </section>
  )
}
