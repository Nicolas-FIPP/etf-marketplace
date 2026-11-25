import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { Button } from '@/components/ui/button'
import { FavoriteButton } from '@/features/favorites/favorite-button'
import type { EditionState } from '../use-edition'
import { usePurchase } from '../use-purchase'

interface PurchaseActionsProps {
  nftId: string
  edition: EditionState
}

export function PurchaseActions({ nftId, edition }: PurchaseActionsProps) {
  const { soldOut, isPending, buy } = usePurchase(nftId, edition)

  return (
    <div className="flex gap-2">
      <Button size="action" disabled={soldOut || isPending} onClick={buy}>
        {soldOut ? 'ESGOTADO' : 'COMPRAR'}
      </Button>
      <Button asChild size="action" variant="outline-primary" className="font-medium">
        <FavoriteButton nftId={nftId}>
          <HeartIcon className="size-5" /> Favoritar
        </FavoriteButton>
      </Button>
    </div>
  )
}
