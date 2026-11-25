import { useQuery } from '@tanstack/react-query'
import { orderSchema, ordersSchema } from '@/contracts/order'
import { privateKeys } from '@/features/auth/queries'
import { type SessionState, useSession } from '@/features/auth/session-store'
import { api } from '@/lib/api'

export function ordersKey({ token }: SessionState) {
  return [...privateKeys.session(token), 'orders']
}

export function useOrdersKey() {
  return ordersKey(useSession())
}

export function useOrders() {
  return useQuery({
    queryKey: [...useOrdersKey(), 'list'],
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/orders', { signal })
      return ordersSchema.parse(data)
    },
    refetchOnMount: 'always',
  })
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: [...useOrdersKey(), id],
    queryFn: async ({ signal }) => {
      const { data } = await api.get(`/orders/${id}`, { signal })
      return orderSchema.parse(data)
    },
  })
}
