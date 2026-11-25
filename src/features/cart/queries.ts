import { keepPreviousData, queryOptions, useQuery } from '@tanstack/react-query'
import { cartSchema, quoteSchema } from '@/contracts/cart'
import type { Network } from '@/contracts/nft'
import { privateKeys } from '@/features/auth/queries'
import { type SessionState, useSession } from '@/features/auth/session-store'
import { api } from '@/lib/api'

export function cartKey({ token, guestId }: SessionState) {
  const owner = token ? privateKeys.session(token) : ['guest', guestId]
  return [...owner, 'cart']
}

export function useCartKey() {
  return cartKey(useSession())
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

export function useQuote(network: Network = 'ethereum') {
  return useQuery({
    queryKey: [...useCartKey(), 'quote', network],
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/cart/quote', { params: { network }, signal })
      return quoteSchema.parse(data)
    },
  })
}
