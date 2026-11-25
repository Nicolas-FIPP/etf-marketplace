import { getRouteApi } from '@tanstack/react-router'
import type { NftFilters } from '@/contracts/nft'

const route = getRouteApi('/')

export function useCatalogFilters() {
  const filters = route.useSearch()
  const navigate = route.useNavigate()

  function updateFilters(changes: Partial<NftFilters>) {
    navigate({
      search: (current) => ({ ...current, page: 1, ...changes }),
      resetScroll: false,
    })
  }

  return { filters, updateFilters }
}
