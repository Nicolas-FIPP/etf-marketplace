import { useState } from 'react'
import SearchIcon from '@/assets/icons/search.svg?react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SearchForm } from './search-form'

export function SearchSheet() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Buscar">
        <SearchIcon />
      </SheetTrigger>
      <SheetContent side="top" className="bg-background">
        <SheetHeader className="mx-auto w-full max-w-xl pb-0">
          <SheetTitle>Buscar NFTs</SheetTitle>
          <SheetDescription>Encontre um item do catálogo pelo nome.</SheetDescription>
        </SheetHeader>
        <SearchForm
          className="mx-auto mb-8 h-[45px] w-full max-w-xl px-4"
          onSearch={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  )
}
