import type { Wallet } from '@/contracts/wallet'
import { checkout } from './checkout.styles'
import { WalletCard } from './wallet-card'

interface WalletCardsProps {
  wallets: Wallet[]
  selectedId?: Wallet['id']
  onSelect: (wallet: Wallet) => void
}

export function WalletCards({ wallets, selectedId, onSelect }: WalletCardsProps) {
  const other = wallets.find(({ id }) => id !== selectedId)

  return (
    <fieldset className={checkout.wallets()}>
      <legend className="mb-4 flex w-full justify-between leading-4 font-bold">
        Carteira conectada
        {other && (
          <button
            type="button"
            onClick={() => onSelect(other)}
            className="text-sm text-highlight"
          >
            Trocar carteira
          </button>
        )}
      </legend>
      {wallets.map((wallet) => (
        <WalletCard
          key={wallet.id}
          wallet={wallet}
          selected={wallet.id === selectedId}
          onSelect={() => onSelect(wallet)}
        />
      ))}
    </fieldset>
  )
}
