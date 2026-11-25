import { createFileRoute } from '@tanstack/react-router'
import { HttpStatusCode, isAxiosError } from 'axios'
import { ErrorMessage } from '@/components/error-message'
import { NotFound } from '@/components/not-found'
import { OrderStatus } from '@/features/orders/components/order-status'
import { PendingOrder } from '@/features/orders/components/pending-order'
import { useOrder } from '@/features/orders/queries'

export const Route = createFileRoute('/_private/pedidos/$id')({
  component: OrderPage,
})

function OrderPage() {
  const { id } = Route.useParams()
  const { data: order, error, refetch } = useOrder(id)

  if (order) return <OrderStatus order={order} />
  if (isAxiosError(error) && error.response?.status === HttpStatusCode.NotFound) {
    return <NotFound title="Pedido não encontrado" />
  }
  if (error) return <ErrorMessage onRetry={refetch} />

  return <PendingOrder title="Carregando pedido" />
}
