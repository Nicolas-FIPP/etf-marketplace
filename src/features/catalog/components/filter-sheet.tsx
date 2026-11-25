import { SlidersHorizontal } from 'lucide-react'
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

export function FilterSheet({ facets }: { facets?: NftPage['facets'] }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button aria-label="Filtros" className="size-[45px] rounded-xl">
          <SlidersHorizontal className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto bg-card">
        <SheetHeader>
          <SheetTitle>Filtros</SheetTitle>
          <SheetDescription>Refine os NFTs do catálogo.</SheetDescription>
        </SheetHeader>
        <Filters facets={facets} />
      </SheetContent>
    </Sheet>
  )
}
