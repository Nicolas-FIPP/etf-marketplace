import { useState } from 'react'
import { FormProvider, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import type { User } from '@/contracts/auth'
import type { CartItem } from '@/contracts/cart'
import type { Checkout } from '@/contracts/order'
import type { Wallet } from '@/contracts/wallet'
import { useQuote } from '@/features/cart/queries'
import { useCheckoutForm } from '../use-checkout-form'
import { checkout } from './checkout.styles'
import { CheckoutDialog } from './checkout-dialog'
import { CollectorSection } from './collector-section'
import { ConnectedWallet } from './connected-wallet'
import { OrderSummary } from './order-summary'
import { ProviderOptions } from './provider-options'
import { WalletCards } from './wallet-cards'

interface CheckoutFormProps {
  user: User
  wallets: Wallet[]
  items: CartItem[]
}

export function CheckoutForm({ user, wallets, items }: CheckoutFormProps) {
  const { form, selectWallet } = useCheckoutForm(user, wallets)
  const { control, handleSubmit } = form
  const [confirming, setConfirming] = useState<Checkout>()
  const [address, network] = useWatch({ control, name: ['address', 'network'] })
  const { data: quote, isFetching } = useQuote(network)

  return (
    <FormProvider {...form}>
      <div className={checkout.layout()}>
        <WalletCards wallets={wallets} address={address} onSelect={selectWallet} />
        <CollectorSection wallets={wallets} address={address} onSelect={selectWallet} />
        <div className="flex flex-col">
          <OrderSummary items={items} quote={quote} updating={isFetching} />
          <div className="max-lg:order-first">
            <ProviderOptions />
            <ConnectedWallet />
          </div>
          <Button
            variant="gradient"
            disabled={!quote?.available || isFetching}
            onClick={handleSubmit(setConfirming)}
            className={checkout.submit()}
          >
            Confirmar compra
          </Button>
        </div>
      </div>
      {confirming && quote && (
        <CheckoutDialog
          checkout={confirming}
          quote={quote}
          updating={isFetching}
          onClose={() => setConfirming(undefined)}
        />
      )}
    </FormProvider>
  )
}
