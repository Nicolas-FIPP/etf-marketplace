import FilterIcon from '@/assets/icons/filter.svg?react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import type { NftPage } from '@/contracts/nft'
import { Filters } from './filters'
import { SortSelect } from './sort-select'

export function FilterSheet({ facets }: { facets?: NftPage['facets'] }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          aria-label="Filtros"
          variant="gradient"
          className="size-[45px] rounded-xl"
        >
          <FilterIcon />
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto bg-card">
        <SheetHeader>
          <SheetTitle>Filtros</SheetTitle>
          <SheetDescription>Refine os NFTs do catálogo.</SheetDescription>
        </SheetHeader>
        <SortSelect className="mx-5" />
        <Filters facets={facets} />
      </SheetContent>
    </Sheet>
  )
}
