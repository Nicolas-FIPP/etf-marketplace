import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { EditionPicker } from './edition-picker'
import { QuantityStepper } from './quantity-stepper'
import { Rating } from './rating'
import { ShareLinks } from './share-links'
import { TokenInfo } from './token-info'

interface PurchasePanelProps {
  nft: Nft
  edition: EditionState
}

export function PurchasePanel({ nft, edition }: PurchasePanelProps) {
  const soldOut = edition.available === 0

  return (
    <div className="hidden min-w-0 flex-1 lg:block">
      <h1 className="text-[28px] leading-[37px] font-bold">{nft.name}</h1>
      <div className="mt-3 flex items-center justify-between border-b border-secondary pb-3">
        <p className="text-[22px] leading-5 font-bold text-highlight">{nft.price} ETH</p>
        <Rating rating={nft.rating} reviews={nft.reviews} />
      </div>
      <h2 className="mt-3.5 text-[15px] leading-4 font-bold">Sobre este NFT:</h2>
      <p className="mt-1.5 mb-3 text-sm leading-6 text-muted-foreground">
        {nft.description}
      </p>
      <EditionPicker
        editions={nft.editions}
        selected={edition.editionId}
        onSelect={edition.selectEdition}
      />
      <div className="mt-3.5 flex items-start justify-between">
        <QuantityStepper
          quantity={edition.quantity}
          max={edition.available}
          onChange={edition.setQuantity}
        />
        <div className="flex gap-2">
          <Button asChild className="h-10 w-[130px] font-bold">
            <OutOfScope disabled={soldOut}>{soldOut ? 'ESGOTADO' : 'COMPRAR'}</OutOfScope>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 w-[130px] border-primary text-highlight"
          >
            <OutOfScope>
              <HeartIcon className="size-5" /> Favoritar
            </OutOfScope>
          </Button>
        </div>
      </div>
      <div className="mt-3.5 space-y-3">
        <TokenInfo nft={nft} />
        <ShareLinks />
      </div>
    </div>
  )
}
