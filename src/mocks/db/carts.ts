import type { NewCartItem } from '@/contracts/cart'
import { findNft } from './nfts'
import { db, type StoredCart } from './store'

const emptyCart: StoredCart = { items: [], coupon: null }

export function findCart(owner: string) {
  return db.getState().carts[owner] ?? emptyCart
}

export function saveCart(owner: string, changes: Partial<StoredCart>) {
  db.setState(({ carts }) => ({
    carts: { ...carts, [owner]: { ...findCart(owner), ...changes } },
  }))
}

export function findStock(nftId: string, editionId: string) {
  const edition = findNft(nftId)?.editions.find(({ id }) => id === editionId)
  return edition?.available ?? 0
}

export function findItem(owner: string, id: string) {
  return findCart(owner).items.find((item) => item.id === id)
}

export function putItem(owner: string, { nftId, editionId, quantity }: NewCartItem) {
  const { items } = findCart(owner)
  const id = `${nftId}:${editionId}`
  const isNew = !findItem(owner, id)

  saveCart(owner, {
    items: isNew
      ? [...items, { id, nftId, editionId, quantity }]
      : items.map((item) => (item.id === id ? { ...item, quantity } : item)),
  })
}

export function removeItem(owner: string, id: string) {
  saveCart(owner, { items: findCart(owner).items.filter((item) => item.id !== id) })
}

export function mergeCarts(source: string, target: string) {
  const guest = findCart(source)

  for (const item of guest.items) {
    const current = findItem(target, item.id)?.quantity ?? 0
    const stock = findStock(item.nftId, item.editionId)
    const quantity = Math.max(current, Math.min(current + item.quantity, stock))
    if (quantity > 0) putItem(target, { ...item, quantity })
  }

  saveCart(target, { coupon: findCart(target).coupon ?? guest.coupon })
  saveCart(source, emptyCart)
}
