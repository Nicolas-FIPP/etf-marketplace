import { useNavigate, useSearch } from '@tanstack/react-router'
import type { FormEvent } from 'react'
import SearchIcon from '@/assets/icons/search-mobile.svg?react'
import { Input } from '@/components/ui/input'

interface SearchFormProps {
  className?: string
  onSearch?: () => void
}

export function SearchForm({ className, onSearch }: SearchFormProps) {
  const { search } = useSearch({ strict: false })
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = new FormData(event.currentTarget).get('search')?.toString().trim()
    navigate({
      to: '/',
      search: (current) => ({ ...current, search: term || undefined, page: 1 }),
      hash: 'catalogo',
    })
    onSearch?.()
  }

  return (
    <search className={className}>
      <form onSubmit={handleSubmit} className="relative h-full">
        <SearchIcon className="absolute inset-y-0 left-3.5 my-auto text-subtle" />
        <Input
          key={search}
          type="search"
          name="search"
          defaultValue={search}
          aria-label="Buscar NFTs"
          placeholder="Explorar coleções"
          className="h-full min-h-9 border-0 bg-card pl-[42px] text-sm font-medium placeholder:text-subtle md:text-sm"
        />
      </form>
    </search>
  )
}
