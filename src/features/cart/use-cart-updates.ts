import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { nftUpdatedSchema } from '@/contracts/events'
import { useSession } from '@/features/auth/session-store'
import { socket } from '@/lib/socket'
import { cartItemsQuery, cartKey } from './queries'

export function useCartUpdates() {
  const queryClient = useQueryClient()
  const session = useSession()

  useEffect(() => {
    const key = cartKey(session)
    const refresh = () => queryClient.invalidateQueries({ queryKey: key })

    const handleUpdate = (event: unknown) => {
      const update = nftUpdatedSchema.safeParse(event).data
      const { queryKey } = cartItemsQuery(key)
      const current = queryClient
        .getQueryData(queryKey)
        ?.find(({ nft }) => nft.id === update?.resourceId)?.nft

      if (!update || !current || update.version <= current.version) return

      queryClient.setQueryData(queryKey, (items) =>
        items?.map((item) =>
          item.nft.id === update.resourceId ? { ...item, nft: update.data } : item,
        ),
      )
      const change = current.price === update.data.price ? 'A disponibilidade' : 'O preço'
      toast.warning(`${change} de ${current.name} mudou. Revise seu carrinho.`)
      refresh()
    }

    socket.on('nft.updated', handleUpdate)
    socket.on('connect', refresh)

    return () => {
      socket.off('nft.updated', handleUpdate)
      socket.off('connect', refresh)
    }
  }, [queryClient, session])
}
