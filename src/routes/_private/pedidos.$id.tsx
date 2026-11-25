import { createFileRoute } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { NotFound } from '@/components/not-found'
import { OrderStatus } from '@/features/orders/components/order-status'
import { PendingOrder } from '@/features/orders/components/pending-order'
import { useOrder } from '@/features/orders/queries'

import { getApiError } from '@/lib/api'

export const Route = createFileRoute('/_private/pedidos/$id')({
  component: OrderPage,
})

function OrderPage() {
  const { id } = Route.useParams()
  const { data: order, error, refetch } = useOrder(id)

  if (order) return <OrderStatus order={order} />
  if (getApiError(error)?.code === 'forbidden') {
    return <NotFound title="Você não tem acesso a este pedido" />
  }
  if (getApiError(error)?.code === 'not_found') {
    return <NotFound title="Pedido não encontrado" />
  }
  if (error) return <ErrorMessage onRetry={refetch} />

  return <PendingOrder title="Carregando pedido" />
}
