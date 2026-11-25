import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { isAxiosError } from 'axios'
import type { Quote } from '@/contracts/cart'
import { type Checkout, orderSchema } from '@/contracts/order'
import { useCartKey } from '@/features/cart/queries'
import { useOrdersKey } from '@/features/orders/queries'
import { api } from '@/lib/api'
import { clearDraft } from './draft-store'

interface PlaceOrder {
  checkout: Checkout
  quote: Quote
}

function isResponseLost(error: Error) {
  return isAxiosError(error) && !error.response
}

export function usePlaceOrder() {
  const queryClient = useQueryClient()
  const ordersKey = useOrdersKey()
  const cartKey = useCartKey()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async ({ checkout, quote }: PlaceOrder) => {
      const { data } = await api.post(
        '/orders',
        { ...checkout, quoteId: quote.id },
        { headers: { 'Idempotency-Key': quote.checkoutId } },
      )
      return orderSchema.parse(data)
    },
    retry: (failures, error) => isResponseLost(error) && failures < 2,
    onSuccess: (order) => {
      clearDraft()
      queryClient.setQueryData([...ordersKey, order.id], order)
      navigate({ to: '/pedidos/$id', params: { id: order.id }, replace: true })
    },
    onError: () => {
      queryClient.invalidateQueries({ queryKey: cartKey })
      queryClient.invalidateQueries({ queryKey: ordersKey })
    },
  })
}
