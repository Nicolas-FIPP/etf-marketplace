import { useMutation, useQueryClient } from '@tanstack/react-query'
import { union, without } from 'es-toolkit'
import { toast } from 'sonner'
import { useUser } from '@/features/auth/queries'
import { useAuthDialog } from '@/features/auth/use-auth-dialog'
import { api } from '@/lib/api'
import { useFavorites, useFavoritesKey } from './queries'

export function useFavorite(nftId: string) {
  const user = useUser()
  const { open } = useAuthDialog()
  const queryClient = useQueryClient()
  const queryKey = useFavoritesKey()
  const { data: favorites = [] } = useFavorites()
  const isFavorite = favorites.includes(nftId)

  const { mutate } = useMutation({
    mutationFn: (favorite: boolean) =>
      api.request({ url: `/favorites/${nftId}`, method: favorite ? 'PUT' : 'DELETE' }),
    onMutate: async (favorite) => {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<string[]>(queryKey)
      queryClient.setQueryData<string[]>(queryKey, (current = []) =>
        favorite ? union(current, [nftId]) : without(current, nftId),
      )
      return { previous }
    },
    onError: (_error, _favorite, context) => {
      queryClient.setQueryData(queryKey, context?.previous)
      toast.error('Não foi possível atualizar seus favoritos.')
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  })

  return {
    isFavorite,
    toggle: () => (user ? mutate(!isFavorite) : open('login')),
  }
}
