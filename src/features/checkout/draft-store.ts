import { createStore } from 'zustand'
import type { Checkout } from '@/contracts/order'
import type { Wallet } from '@/contracts/wallet'

interface CheckoutDraft {
  userId?: string
  walletId?: Wallet['id']
  values?: Partial<Checkout>
}

export const draftStore = createStore<CheckoutDraft>()(() => ({}))

export function clearDraft() {
  draftStore.setState({}, true)
}
