import { useNavigate, useSearch } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import SearchIcon from '@/assets/icons/search-mobile.svg?react'
import { Input } from '@/components/ui/input'

interface SearchFormProps {
  className?: string
  onSearch?: () => void
}

export function SearchForm({ className, onSearch }: SearchFormProps) {
  const { search = '' } = useSearch({ strict: false })
  const navigate = useNavigate()
  const { register, handleSubmit } = useForm({ values: { search } })

  const submit = handleSubmit((values) => {
    navigate({
      to: '/',
      search: (current) => ({
        ...current,
        search: values.search.trim() || undefined,
        page: 1,
      }),
      hash: 'catalogo',
    })
    onSearch?.()
  })

  return (
    <search className={className}>
      <form onSubmit={submit} className="relative h-full font-medium">
        <SearchIcon className="absolute inset-y-0 left-3.5 my-auto text-subtle" />
        <Input
          type="search"
          aria-label="Buscar NFTs"
          placeholder="Explorar coleções"
          className="h-full border-0 bg-card pl-[42px] text-sm placeholder:text-subtle"
          {...register('search')}
        />
      </form>
    </search>
  )
}
