import type { Nft } from '@/contracts/nft'
import type { Order } from '@/contracts/order'
import { listPending, settleOrder } from './db/orders'
import { db, type PaymentOutcome } from './db/store'
import { broadcast, sendToUser } from './realtime/server'

const PROCESSING_TIME = 2_500

export function publishNft(nft: Nft) {
  broadcast('nft.updated', {
    id: `${nft.id}:${nft.version}`,
    resourceId: nft.id,
    version: nft.version,
    data: nft,
  })
}

function publishOrder(userId: string, order: Order) {
  sendToUser(userId, 'order.updated', {
    id: `${order.id}:${order.version}`,
    resourceId: order.id,
    version: order.version,
    data: order,
  })
}

export function settlePayment(orderId: string, outcome: PaymentOutcome) {
  if (outcome === 'pending') return

  const result = settleOrder(orderId, outcome)
  if (!result) return

  publishOrder(result.userId, result.order)
  result.changedNfts.forEach(publishNft)
}

export function processPayment(orderId: string) {
  setTimeout(() => settlePayment(orderId, db.getState().paymentOutcome), PROCESSING_TIME)
}

export function resumePayments() {
  for (const { id } of listPending()) processPayment(id)
}

export function setPaymentOutcome(paymentOutcome: PaymentOutcome) {
  db.setState({ paymentOutcome })
}

export function settlePayments(outcome: PaymentOutcome) {
  for (const { id } of listPending()) settlePayment(id, outcome)
}
