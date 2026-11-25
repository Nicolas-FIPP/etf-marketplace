import { useQueries, useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { privateKeys, useUser } from '@/features/auth/queries'
import { nftDetailQuery } from '@/features/catalog/queries'
import { api } from '@/lib/api'

const favoritesSchema = z.array(z.string())

export function useFavoritesKey() {
  return [...privateKeys.user(useUser()?.id), 'favorites']
}

export function useFavorites() {
  const user = useUser()

  return useQuery({
    queryKey: useFavoritesKey(),
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/favorites', { signal })
      return favoritesSchema.parse(data)
    },
    enabled: user !== undefined,
  })
}

export function useFavoriteNfts() {
  const favorites = useFavorites()
  const ids = favorites.data ?? []

  const nfts = useQueries({
    queries: ids.map(nftDetailQuery),
    combine: (results) => ({
      data: results.flatMap(({ data }) => data ?? []),
      isPending: results.some(({ isPending }) => isPending),
      isError: results.some(({ isError }) => isError),
      refetch: () => Promise.all(results.map(({ refetch }) => refetch())),
    }),
  })

  return {
    data: nfts.data,
    isPending: favorites.isPending || nfts.isPending,
    isError: favorites.isError || nfts.isError,
    refetch: () => (favorites.isError ? favorites.refetch() : nfts.refetch()),
  }
}
