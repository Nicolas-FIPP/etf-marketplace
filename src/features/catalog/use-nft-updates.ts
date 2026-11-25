import { type QueryClient, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { nftUpdatedSchema } from '@/contracts/events'
import type { Nft, NftPage } from '@/contracts/nft'
import { socket } from '@/lib/socket'
import { nftKeys } from './queries'

function newest(current: Nft, incoming: Nft) {
  return current.id === incoming.id && incoming.version > current.version
    ? incoming
    : current
}

function applyUpdate(queryClient: QueryClient, nft: Nft) {
  queryClient.setQueryData<Nft>(
    nftKeys.detail(nft.id),
    (current) => current && newest(current, nft),
  )
  queryClient.setQueriesData<Nft[]>({ queryKey: nftKeys.relatedLists() }, (related) =>
    related?.map((current) => newest(current, nft)),
  )
  queryClient.setQueriesData<NftPage>(
    { queryKey: nftKeys.lists() },
    (page) =>
      page && { ...page, items: page.items.map((current) => newest(current, nft)) },
  )
}

export function useNftUpdates() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const handleUpdate = (event: unknown) => {
      const result = nftUpdatedSchema.safeParse(event)
      if (result.success) applyUpdate(queryClient, result.data.data)
    }
    const reconcile = () => {
      queryClient.invalidateQueries({ queryKey: nftKeys.all })
    }

    socket.on('nft.updated', handleUpdate)
    socket.on('connect', reconcile)

    return () => {
      socket.off('nft.updated', handleUpdate)
      socket.off('connect', reconcile)
    }
  }, [queryClient])
}
