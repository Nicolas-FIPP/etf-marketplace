import { useState } from 'react'
import type { Wallet } from '@/contracts/wallet'
import { shortAddress } from '@/lib/format'
import { WalletForm } from './wallet-form'

interface SecondaryWalletProps {
  primary?: Wallet
  wallet?: Wallet
}

export function SecondaryWallet({ primary, wallet }: SecondaryWalletProps) {
  const [editing, setEditing] = useState(false)
  const [sameAsPrimary, setSameAsPrimary] = useState(false)
  const initial = sameAsPrimary ? primary : wallet
  const open = editing || sameAsPrimary

  return (
    <section aria-labelledby="secondary-wallet" className="mt-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="secondary-wallet" className="text-section">
          Carteira secundária
        </h2>
        <div className="flex gap-2 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              disabled={!primary}
              checked={sameAsPrimary}
              onChange={(event) => setSameAsPrimary(event.target.checked)}
              className="size-4 appearance-none rounded-full border border-primary p-[3px] checked:bg-primary checked:bg-clip-content"
            />
            Igual à carteira principal
          </label>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setEditing(!editing)}
            className="text-base leading-4 font-medium text-highlight"
          >
            {wallet ? 'Editar' : 'Adicionar'}
          </button>
        </div>
      </header>
      {open ? (
        <WalletForm key={String(sameAsPrimary)} id="secondary" wallet={initial} />
      ) : (
        <p className="mt-3 text-sm leading-4 text-muted-foreground">
          {wallet
            ? `${wallet.nickname} · ${shortAddress(wallet.address)}`
            : 'Você ainda não adicionou uma carteira secundária.'}
        </p>
      )}
    </section>
  )
}
