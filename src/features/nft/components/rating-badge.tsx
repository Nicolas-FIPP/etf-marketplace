import StarIcon from '@/assets/icons/star.svg?react'
import type { Nft } from '@/contracts/nft'
import { mobileSheet } from './mobile-sheet.styles'

export function RatingBadge({ rating, reviews }: Pick<Nft, 'rating' | 'reviews'>) {
  return (
    <p className={mobileSheet.rating()}>
      <StarIcon className="text-highlight" /> {rating}
      <span className="text-muted-foreground">({reviews})</span>
    </p>
  )
}
