import { range } from 'es-toolkit'
import StarIcon from '@/assets/icons/star.svg?react'
import type { Nft } from '@/contracts/nft'

const MAX_RATING = 5

export function Rating({ rating, reviews }: Pick<Nft, 'rating' | 'reviews'>) {
  return (
    <div className="flex items-center gap-1 text-[15px] leading-5">
      <span
        role="img"
        aria-label={`Nota ${rating} de ${MAX_RATING}`}
        className="flex gap-1"
      >
        {range(1, MAX_RATING + 1).map((star) => (
          <StarIcon
            key={star}
            className={
              star <= Math.floor(rating) ? 'text-primary' : 'text-muted-foreground'
            }
          />
        ))}
      </span>
      {reviews} avaliações de colecionadores
    </div>
  )
}
