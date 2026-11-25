import type { Wallet } from '@/contracts/wallet'
import { networkLabels } from '@/features/catalog/labels'
import { shortAddress } from '@/lib/format'
import { checkout } from './checkout.styles'

interface WalletCardsProps {
  wallets: Wallet[]
  address: string
  onSelect: (wallet: Wallet) => void
}

export function WalletCards({ wallets, address, onSelect }: WalletCardsProps) {
  const other = wallets.find((wallet) => wallet.address !== address)

  return (
    <fieldset className="mt-4 space-y-5 lg:hidden">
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
        <label key={wallet.id} className={checkout.card()}>
          <input
            type="radio"
            name="wallet"
            checked={wallet.address === address}
            onChange={() => onSelect(wallet)}
            className={checkout.radio()}
          />
          <span className="text-sm leading-[22px] text-muted-foreground">
            <strong className="block text-base leading-6 text-foreground">
              {wallet.nickname}
            </strong>
            {wallet.secondaryAddress || shortAddress(wallet.address)}
            <br />
            Rede {networkLabels[wallet.network]}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
