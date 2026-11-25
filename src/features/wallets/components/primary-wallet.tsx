import { useRef } from 'react'
import type { Wallet } from '@/contracts/wallet'
import { WalletForm } from './wallet-form'

export function PrimaryWallet({ wallet }: { wallet?: Wallet }) {
  const container = useRef<HTMLDivElement>(null)

  return (
    <section ref={container}>
      <header className="flex justify-between gap-4 text-section">
        <h1>Carteira principal</h1>
        <button
          type="button"
          onClick={() => container.current?.querySelector('input')?.focus()}
          className="text-base leading-4 font-medium text-highlight"
        >
          {wallet ? 'Editar' : 'Adicionar'}
        </button>
      </header>
      <p className="mt-2 text-sm leading-4 text-muted-foreground">
        Estas carteiras ficam disponíveis no pagamento e para receber NFTs comprados.
      </p>
      <WalletForm id="primary" wallet={wallet} />
    </section>
  )
}
