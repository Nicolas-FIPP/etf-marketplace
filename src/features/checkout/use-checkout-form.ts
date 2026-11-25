import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { User } from '@/contracts/auth'
import { type Checkout, checkoutSchema } from '@/contracts/order'
import type { Wallet } from '@/contracts/wallet'
import { draftStore } from './draft-store'

function fromWallet(user: User, wallet?: Wallet): Partial<Checkout> {
  const { displayName, network, profileName, address, provider } = wallet ?? {}

  return {
    username: user.username,
    displayName: displayName ?? '',
    network,
    profileName: profileName ?? '',
    address: address ?? '',
    secondaryAddress: wallet?.secondaryAddress ?? '',
    provider,
    referralCode: wallet?.referralCode ?? '',
    email: wallet?.email ?? user.email,
    ensSuffix: wallet?.ensSuffix ?? '.eth',
  }
}

export function useCheckoutForm(user: User, wallets: Wallet[]) {
  const stored = draftStore.getState()
  const draft = stored.userId === user.id ? stored : undefined
  const [selectedId, setSelectedId] = useState(draft ? draft.walletId : wallets[0]?.id)
  const form = useForm<Checkout>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: draft?.values ?? { ...fromWallet(user, wallets[0]), note: '' },
  })
  const { reset, getValues, subscribe } = form

  useEffect(
    () =>
      subscribe({
        formState: { values: true },
        callback: ({ values }) =>
          draftStore.setState({ userId: user.id, walletId: selectedId, values }),
      }),
    [subscribe, user.id, selectedId],
  )

  function selectWallet(wallet?: Wallet) {
    setSelectedId(wallet?.id)
    reset({ ...getValues(), ...fromWallet(user, wallet) })
  }

  return { form, selectedId, selectWallet }
}
