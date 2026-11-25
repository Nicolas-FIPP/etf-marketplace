import Big from 'big.js'
import type { NewOrder, Order, OrderItem } from '@/contracts/order'
import { findStock, finishCheckout, removePurchased } from './carts'
import { findNft, updateNft } from './nfts'
import { createQuote, listItems } from './quotes'
import { db, type StoredOrder } from './store'

function toPublicOrder({
  userId,
  idempotencyKey,
  request,
  ...order
}: StoredOrder): Order {
  return order
}

function createItems(userId: string): OrderItem[] {
  return listItems(userId).map(({ id, nft, editionId, quantity }) => ({
    id,
    nftId: nft.id,
    name: nft.name,
    image: nft.image,
    tokenId: nft.tokenId,
    editionId,
    edition: nft.editions.find((edition) => edition.id === editionId)?.name ?? '',
    quantity,
    total: Big(nft.price).times(quantity).toFixed(),
  }))
}

function createTransaction() {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return `0x${Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')}`
}

export function listOrders(userId: string) {
  const { orders } = db.getState()
  return orders.filter((order) => order.userId === userId).map(toPublicOrder)
}

export function findOrder(userId: string, id: string) {
  return listOrders(userId).find((order) => order.id === id)
}

export function orderExists(id: string) {
  return db.getState().orders.some((order) => order.id === id)
}

export function findAttempt(userId: string, idempotencyKey: string) {
  return db
    .getState()
    .orders.find(
      (order) => order.userId === userId && order.idempotencyKey === idempotencyKey,
    )
}

export function listPending() {
  return db.getState().orders.filter(({ status }) => status === 'pending')
}

export function createOrder(userId: string, idempotencyKey: string, request: NewOrder) {
  const { subtotal, discount, networkFee, total } = createQuote(userId, request.network)
  const order: StoredOrder = {
    id: crypto.randomUUID(),
    userId,
    idempotencyKey,
    request,
    status: 'pending',
    version: 1,
    createdAt: new Date().toISOString(),
    transaction: createTransaction(),
    network: request.network,
    provider: request.provider,
    address: request.address,
    items: createItems(userId),
    subtotal,
    discount,
    networkFee,
    total,
  }

  db.setState(({ orders }) => ({ orders: [...orders, order] }))
  return toPublicOrder(order)
}

function sellEdition({ nftId, editionId, quantity }: OrderItem) {
  const editions = findNft(nftId)?.editions.map((edition) =>
    edition.id === editionId
      ? { ...edition, available: edition.available - quantity }
      : edition,
  )
  return updateNft(nftId, { editions })
}

export function settleOrder(id: string, status: 'confirmed' | 'rejected') {
  const pending = listPending().find((order) => order.id === id)
  if (!pending) return

  const inStock = pending.items.every(
    ({ nftId, editionId, quantity }) => quantity <= findStock(nftId, editionId),
  )
  const settled: StoredOrder = {
    ...pending,
    status: inStock ? status : 'rejected',
    version: pending.version + 1,
  }

  db.setState(({ orders }) => ({
    orders: orders.map((order) => (order.id === id ? settled : order)),
  }))
  finishCheckout(pending.userId)

  const confirmed = settled.status === 'confirmed'
  if (confirmed) removePurchased(pending.userId, pending.items)

  return {
    userId: pending.userId,
    order: toPublicOrder(settled),
    changedNfts: confirmed ? settled.items.map(sellEdition) : [],
  }
}
