import { createStore } from 'zustand'
import type { Checkout } from '@/contracts/order'

interface CheckoutDraft {
  userId?: string
  values?: Partial<Checkout>
}

export const draftStore = createStore<CheckoutDraft>()(() => ({}))

export function clearDraft() {
  draftStore.setState({}, true)
}
