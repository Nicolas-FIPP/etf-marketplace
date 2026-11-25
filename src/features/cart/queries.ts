import { queryOptions, useQuery } from '@tanstack/react-query'
import { cartSchema, quoteSchema } from '@/contracts/cart'
import { privateKeys } from '@/features/auth/queries'
import { useSessionState } from '@/features/auth/session-store'
import { api } from '@/lib/api'

export function useCartKey() {
  const token = useSessionState((state) => state.token)
  const guestId = useSessionState((state) => state.guestId)
  const owner = token ? privateKeys.session(token) : ['guest', guestId]

  return [...owner, 'cart']
}

export function cartItemsQuery(cartKey: unknown[]) {
  return queryOptions({
    queryKey: [...cartKey, 'items'],
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/cart', { signal })
      return cartSchema.parse(data)
    },
  })
}

export function useCartItems() {
  return useQuery(cartItemsQuery(useCartKey()))
}

export function useQuote() {
  return useQuery({
    queryKey: [...useCartKey(), 'quote'],
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/cart/quote', { signal })
      return quoteSchema.parse(data)
    },
  })
}
