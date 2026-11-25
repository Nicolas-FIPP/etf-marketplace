import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'
import { BuyBar } from './buy-bar'
import { EditionPicker } from './edition-picker'
import { mobileSheet } from './mobile-sheet.styles'
import { RatingBadge } from './rating-badge'
import { TokenInfo } from './token-info'

interface MobileSheetProps {
  nft: Nft
  edition: EditionState
}

export function MobileSheet({ nft, edition }: MobileSheetProps) {
  return (
    <div className={mobileSheet.sheet()}>
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl leading-[27px] font-bold">{nft.name}</h1>
        <RatingBadge rating={nft.rating} reviews={nft.reviews} />
      </div>
      <p className="my-3 text-body text-muted-foreground">{nft.description}</p>
      <EditionPicker nft={nft} edition={edition} />
      <div className="mt-3">
        <TokenInfo nft={nft} />
      </div>
      <BuyBar nft={nft} edition={edition} />
    </div>
  )
}
