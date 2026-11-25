import { cn } from 'cn'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { type NftFilters, sortOptions } from '@/contracts/nft'
import { sortLabels } from '../labels'
import { useCatalogFilters } from '../use-catalog-filters'

export function SortSelect({ className }: { className?: string }) {
  const { filters, updateFilters } = useCatalogFilters()

  return (
    <Select
      value={filters.sort}
      onValueChange={(sort) => updateFilters({ sort: sort as NftFilters['sort'] })}
    >
      <SelectTrigger
        aria-label="Ordenar por"
        className={cn('border-0 px-0 text-[15px] shadow-none', className)}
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
  )
}
