import { tv } from 'tailwind-variants/lite'
import { tabs } from '@/contracts/nft'
import { tabLabels } from '../labels'
import { useCatalogFilters } from '../use-catalog-filters'
import { SortSelect } from './sort-select'

const list = tv({
  base: [
    'flex gap-4 text-sm whitespace-nowrap max-[389px]:gap-3 max-[389px]:text-xs',
    'lg:gap-5 lg:text-[15px] lg:font-medium',
    '[&>:first-child]:max-lg:-mr-3',
  ],
})

export function Toolbar() {
  const { filters, updateFilters } = useCatalogFilters()

  return (
    <div className="flex h-5 flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:h-auto xl:h-[18px]">
      <div className={list()}>
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={filters.tab === tab}
            onClick={() => updateFilters({ tab })}
            className="underline-tab border-b-2 pb-1"
          >
            {tabLabels[tab]}
          </button>
        ))}
      </div>
      <SortSelect className="hidden lg:flex" />
    </div>
  )
}
