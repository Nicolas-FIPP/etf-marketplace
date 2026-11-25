import { Skeleton } from '@/components/ui/skeleton'
import type { NftPage } from '@/contracts/nft'
import { collectionLabels, networkLabels } from '../labels'
import { useCatalogFilters } from '../use-catalog-filters'
import { FilterGroup } from './filter-group'
import { PriceFilter } from './price-filter'

export function Filters({ facets }: { facets?: NftPage['facets'] }) {
  const { filters, updateFilters } = useCatalogFilters()

  return (
    <div className="space-y-[34px] bg-card p-5 pt-3.5">
      <FilterGroup
        title="Coleções"
        labels={collectionLabels}
        counts={facets?.collections}
        countClassName="pr-3 font-bold"
        selected={filters.collections}
        onChange={(collections) => updateFilters({ collections })}
      />
      {facets ? (
        <PriceFilter key={`${filters.minPrice}-${filters.maxPrice}`} {...facets.price} />
      ) : (
        <Skeleton className="h-[134px]" />
      )}
      <FilterGroup
        title="Rede"
        labels={networkLabels}
        counts={facets?.networks}
        selected={filters.networks}
        onChange={(networks) => updateFilters({ networks })}
      />
    </div>
  )
}
