import CartIcon from '@/assets/icons/cart-filled.svg?react'
import { Price } from '@/components/price'
import { QuantityStepper } from '@/components/quantity-stepper'
import { Button } from '@/components/ui/button'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { usePurchase } from '../use-purchase'
import { mobileSheet } from './mobile-sheet.styles'

interface BuyBarProps {
  nft: Nft
  edition: EditionState
}

export function BuyBar({ nft, edition }: BuyBarProps) {
  const { soldOut, isPending, addToCart, buy } = usePurchase(nft.id, edition)

  return (
    <div className={mobileSheet.buyBar()}>
      <div className="flex h-[30px] items-center justify-between">
        <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
          Qtd.
          <QuantityStepper {...edition} onChange={edition.setQuantity} />
        </div>
        <p className="text-xl font-bold text-highlight">
          <Price value={nft.price} />
        </p>
      </div>
      <div className="mt-5 flex gap-3">
        <Button
          size="pill"
          variant="gradient"
          disabled={soldOut || isPending}
          onClick={buy}
        >
          {soldOut ? 'Esgotado' : 'Comprar NFT'}
        </Button>
        <button
          type="button"
          aria-label="Adicionar ao carrinho"
          disabled={soldOut || isPending}
          onClick={addToCart}
          className="circle size-[60px] border bg-secondary/40 text-subtle"
        >
          <CartIcon />
        </button>
      </div>
    </div>
  )
}
