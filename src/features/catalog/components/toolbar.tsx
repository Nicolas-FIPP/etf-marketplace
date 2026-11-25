import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { type NftFilters, sortOptions, tabs } from '@/contracts/nft'
import { sortLabels, tabLabels } from '../labels'
import { useCatalogFilters } from '../use-catalog-filters'

export function Toolbar() {
  const { filters, updateFilters } = useCatalogFilters()

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-2 text-[13px] whitespace-nowrap sm:gap-4 sm:text-sm lg:gap-5 lg:text-[15px]">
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
      <Select
        value={filters.sort}
        onValueChange={(sort) => updateFilters({ sort: sort as NftFilters['sort'] })}
      >
        <SelectTrigger
          aria-label="Ordenar por"
          className="border-0 px-0 text-sm shadow-none lg:text-[15px]"
        >
          <span>
            Ordenar por: <SelectValue />
          </span>
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((sort) => (
            <SelectItem key={sort} value={sort}>
              {sortLabels[sort]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
