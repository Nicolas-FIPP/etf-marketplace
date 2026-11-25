import { useNavigate, useSearch } from '@tanstack/react-router'
import { cn } from 'cn'
import { Search } from 'lucide-react'
import type { FormEvent } from 'react'
import { Input } from '@/components/ui/input'

export function SearchForm({ className }: { className?: string }) {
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
  }

  return (
    <search className={cn('relative', className)}>
      <form onSubmit={handleSubmit} className="h-full">
        <Search className="absolute inset-y-0 left-3 my-auto size-5 text-subtle" />
        <Input
          key={search}
          type="search"
          name="search"
          defaultValue={search}
          aria-label="Buscar NFTs"
          placeholder="Explorar coleções"
          className="h-full min-h-9 border-0 bg-card pl-10"
        />
      </form>
    </search>
  )
}
