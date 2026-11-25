import { type QueryClient, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import type { CartItem } from '@/contracts/cart'
import { orderUpdatedSchema } from '@/contracts/events'
import type { Order } from '@/contracts/order'
import { type SessionState, useSession } from '@/features/auth/session-store'
import { cartItemsQuery, cartKey } from '@/features/cart/queries'
import { socket } from '@/lib/socket'
import { ordersKey } from './queries'

function withoutPurchased(items: CartItem[], order: Order) {
  return items.flatMap((item) => {
    const bought = order.items.find(({ id }) => id === item.id)
    const quantity = item.quantity - (bought?.quantity ?? 0)
    return quantity > 0 ? [{ ...item, quantity }] : []
  })
}

function applyUpdate(queryClient: QueryClient, session: SessionState, order: Order) {
  const queryKey = [...ordersKey(session), order.id]
  const current = queryClient.getQueryData<Order>(queryKey)
  if (!current || order.version <= current.version) return

  queryClient.cancelQueries({ queryKey })
  queryClient.setQueryData(queryKey, order)

  const cart = cartKey(session)
  if (order.status === 'confirmed') {
    queryClient.setQueryData(
      cartItemsQuery(cart).queryKey,
      (items) => items && withoutPurchased(items, order),
    )
  }
  queryClient.invalidateQueries({ queryKey: cart })
}

export function useOrderUpdates() {
  const queryClient = useQueryClient()
  const session = useSession()

  useEffect(() => {
    const { token } = session
    if (!token) return

    const handleUpdate = (event: unknown) => {
      const update = orderUpdatedSchema.safeParse(event).data
      if (update) applyUpdate(queryClient, session, update.data)
    }
    const reconcile = () => {
      socket.emit('session.start', token)
      queryClient.invalidateQueries({ queryKey: ordersKey(session) })
    }

    if (socket.connected) reconcile()
    socket.on('order.updated', handleUpdate)
    socket.on('connect', reconcile)

    return () => {
      socket.off('order.updated', handleUpdate)
      socket.off('connect', reconcile)
    }
  }, [queryClient, session])
}
