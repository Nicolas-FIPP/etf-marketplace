import type { Order } from '@/contracts/order'
import { PendingOrder } from './pending-order'
import { Receipt } from './receipt'
import { RejectedOrder } from './rejected-order'

export function OrderStatus({ order }: { order: Order }) {
  if (order.status === 'confirmed') return <Receipt order={order} />
  if (order.status === 'rejected') return <RejectedOrder />

  return <PendingOrder title="Aguardando confirmação do pagamento" />
}
