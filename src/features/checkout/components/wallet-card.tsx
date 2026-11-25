import { Link } from '@tanstack/react-router'
import { EllipsisVertical } from 'lucide-react'
import type { Wallet } from '@/contracts/wallet'
import { networkLabels } from '@/features/catalog/labels'
import { shortAddress } from '@/lib/format'
import { checkout } from './checkout.styles'

interface WalletCardProps {
  wallet: Wallet
  selected: boolean
  onSelect: () => void
}

export function WalletCard({ wallet, selected, onSelect }: WalletCardProps) {
  const network = networkLabels[wallet.network]

  return (
    <div className="relative">
      <label className={checkout.card()}>
        <input
          type="radio"
          name="wallet"
          checked={selected}
          onChange={onSelect}
          className={checkout.radio()}
        />
        <span className="text-sm leading-[22px] text-muted-foreground">
          <strong className="block text-base leading-6 text-foreground">
            {wallet.nickname}
          </strong>
          {wallet.secondaryAddress || shortAddress(wallet.address)}
          <br />
          {wallet.network === 'ethereum'
            ? `Rede principal ${network}`
            : `Rede ${network}`}
        </span>
      </label>
      <Link
        to="/carteiras"
        aria-label={`Editar ${wallet.nickname}`}
        className="circle absolute inset-y-0 right-2 my-auto size-9 text-subtle"
      >
        <EllipsisVertical className="size-5" />
      </Link>
    </div>
  )
}
