import CartIcon from '@/assets/icons/cart-filled.svg?react'
import StarIcon from '@/assets/icons/star.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { EditionPicker } from './edition-picker'
import { QuantityStepper } from './quantity-stepper'
import { TokenInfo } from './token-info'

interface MobileSheetProps {
  nft: Nft
  edition: EditionState
}

export function MobileSheet({ nft, edition }: MobileSheetProps) {
  return (
    <div className="relative -mx-6 -mt-8 rounded-t-[32px] bg-card px-6 pt-8 pb-8 lg:hidden">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl leading-[27px] font-bold">{nft.name}</h1>
        <p className="flex items-center gap-1 rounded-full border border-primary px-1.5 py-0.5 text-sm font-medium whitespace-nowrap">
          <StarIcon className="text-highlight" /> {nft.rating}
          <span className="text-muted-foreground">({nft.reviews})</span>
        </p>
      </div>
      <p className="mt-3 mb-3 text-sm leading-6 text-muted-foreground">
        {nft.description}
      </p>
      <EditionPicker
        editions={nft.editions}
        selected={edition.editionId}
        onSelect={edition.selectEdition}
      />
      <div className="mt-3">
        <TokenInfo nft={nft} />
      </div>
      <BuyBar nft={nft} edition={edition} />
    </div>
  )
}

function BuyBar({ nft, edition }: MobileSheetProps) {
  const soldOut = edition.available === 0

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 rounded-t-[32px] bg-card px-6 pt-5 pb-8 shadow-[0_-8px_24px_#0a060473]">
      <div className="flex h-[30px] items-center justify-between">
        <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
          Qtd.
          <QuantityStepper
            quantity={edition.quantity}
            max={edition.available}
            onChange={edition.setQuantity}
            className="text-foreground"
          />
        </div>
        <p className="text-xl font-bold text-highlight">{nft.price} ETH</p>
      </div>
      <div className="mt-5 flex gap-3">
        <Button
          asChild
          className="h-[60px] w-[196px] rounded-full bg-linear-to-r from-primary to-primary/70 text-base font-bold"
        >
          <OutOfScope disabled={soldOut}>
            {soldOut ? 'Esgotado' : 'Comprar NFT'}
          </OutOfScope>
        </Button>
        <OutOfScope
          aria-label="Adicionar ao carrinho"
          disabled={soldOut}
          className="grid size-[60px] place-items-center rounded-full border border-border bg-secondary/40 text-subtle"
        >
          <CartIcon />
        </OutOfScope>
      </div>
    </div>
  )
}
