import CartIcon from '@/assets/icons/cart-filled.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Price } from '@/components/price'
import { Button } from '@/components/ui/button'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { mobileSheet } from './mobile-sheet.styles'
import { QuantityStepper } from './quantity-stepper'

interface BuyBarProps {
  nft: Nft
  edition: EditionState
}

export function BuyBar({ nft, edition }: BuyBarProps) {
  const soldOut = edition.available === 0

  return (
    <div className={mobileSheet.buyBar()}>
      <div className="flex h-[30px] items-center justify-between">
        <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
          Qtd.
          <QuantityStepper edition={edition} />
        </div>
        <p className="text-xl font-bold text-highlight">
          <Price value={nft.price} />
        </p>
      </div>
      <div className="mt-5 flex gap-3">
        <Button asChild size="pill" variant="gradient">
          <OutOfScope disabled={soldOut}>
            {soldOut ? 'Esgotado' : 'Comprar NFT'}
          </OutOfScope>
        </Button>
        <OutOfScope
          aria-label="Adicionar ao carrinho"
          disabled={soldOut}
          className="circle size-[60px] border bg-secondary/40 text-subtle"
        >
          <CartIcon />
        </OutOfScope>
      </div>
    </div>
  )
}
