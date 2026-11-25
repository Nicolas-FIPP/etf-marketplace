import { tabs } from '@/contracts/nft'
import { tabLabels } from '../labels'
import { useCatalogFilters } from '../use-catalog-filters'
import { SortSelect } from './sort-select'

export function Toolbar() {
  const { filters, updateFilters } = useCatalogFilters()

  return (
    <div className="flex h-5 items-center justify-between lg:h-[18px]">
      <div className="flex gap-4 text-sm whitespace-nowrap first:*:-mr-3 lg:gap-5 lg:font-medium lg:first:*:mr-0 lg:text-[15px]">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={filters.tab === tab}
            onClick={() => updateFilters({ tab })}
            className="border-b-2 border-transparent pb-1 aria-pressed:border-primary aria-pressed:font-bold aria-pressed:text-highlight"
          >
            {tabLabels[tab]}
          </button>
        ))}
      </div>
      <SortSelect className="hidden lg:flex" />
    </div>
  )
}
