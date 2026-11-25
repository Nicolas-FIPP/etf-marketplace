import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { CartItem, Coupon, NewCartItem } from '@/contracts/cart'
import { api, getApiError } from '@/lib/api'
import { cartItemsQuery, useCartKey } from './queries'

function showError(error: Error) {
  toast.error(getApiError(error)?.message ?? 'Não foi possível atualizar o carrinho.')
}

function useRefreshCart() {
  const queryClient = useQueryClient()
  const cartKey = useCartKey()

  return () => {
    const isLastMutation = queryClient.isMutating({ mutationKey: cartKey }) === 1
    return isLastMutation && queryClient.invalidateQueries({ queryKey: cartKey })
  }
}

function useCartMutation<Input>(mutationFn: (input: Input) => Promise<unknown>) {
  const mutationKey = useCartKey()
  const onSettled = useRefreshCart()

  return { mutationKey, mutationFn, onSettled, scope: { id: 'cart' } }
}

function useOptimisticItems<Input>(
  mutationFn: (input: Input) => Promise<unknown>,
  update: (items: CartItem[], input: Input) => CartItem[],
) {
  const queryClient = useQueryClient()
  const { queryKey } = cartItemsQuery(useCartKey())

  return useMutation({
    ...useCartMutation(mutationFn),
    onMutate: async (input: Input) => {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData(queryKey)
      queryClient.setQueryData(queryKey, (items) => items && update(items, input))
      return { previous }
    },
    onError: (error, _input, context) => {
      queryClient.setQueryData(queryKey, context?.previous)
      showError(error)
    },
  })
}

export function useAddToCart() {
  return useMutation({
    ...useCartMutation((item: NewCartItem) => api.post('/cart/items', item)),
    onError: showError,
  })
}

export function useSetQuantity(id: string) {
  return useOptimisticItems(
    (quantity: number) => api.patch(`/cart/items/${id}`, { quantity }),
    (items, quantity) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item)),
  )
}

export function useRemoveItem(id: string) {
  return useOptimisticItems<void>(
    () => api.delete(`/cart/items/${id}`),
    (items) => items.filter((item) => item.id !== id),
  )
}

export function useApplyCoupon() {
  return useMutation(useCartMutation((coupon: Coupon) => api.put('/cart/coupon', coupon)))
}

export function useRemoveCoupon() {
  return useMutation({
    ...useCartMutation<void>(() => api.delete('/cart/coupon')),
    onError: showError,
  })
}
