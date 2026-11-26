import { Price } from '@/components/price'
import { QuantityStepper } from '@/components/quantity-stepper'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { EditionPicker } from './edition-picker'
import { PurchaseActions } from './purchase-actions'
import { Rating } from './rating'
import { ShareLinks } from './share-links'
import { TokenInfo } from './token-info'

interface PurchasePanelProps {
  nft: Nft
  edition: EditionState
}

export function PurchasePanel({ nft, edition }: PurchasePanelProps) {
  return (
    <div className="stagger hidden min-w-0 flex-1 lg:block">
      <h1 className="text-heading">{nft.name}</h1>
      <div className="mt-3 flex justify-between border-b border-secondary pb-3">
        <p className="text-price text-highlight">
          <Price value={nft.price} />
        </p>
        <Rating rating={nft.rating} reviews={nft.reviews} />
      </div>
      <h2 className="mt-3.5 text-label">Sobre este NFT:</h2>
      <p className="mt-1.5 mb-3 text-body text-muted-foreground">{nft.description}</p>
      <EditionPicker nft={nft} edition={edition} />
      <div className="my-3.5 flex items-start justify-between">
        <QuantityStepper {...edition} onChange={edition.setQuantity} />
        <PurchaseActions nftId={nft.id} edition={edition} />
      </div>
      <TokenInfo nft={nft} />
      <ShareLinks name={nft.name} />
    </div>
  )
}
