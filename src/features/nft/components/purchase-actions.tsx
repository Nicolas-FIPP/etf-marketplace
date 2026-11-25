import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { FavoriteButton } from '@/features/favorites/favorite-button'

interface PurchaseActionsProps {
  nftId: string
  soldOut: boolean
}

export function PurchaseActions({ nftId, soldOut }: PurchaseActionsProps) {
  return (
    <div className="flex gap-2">
      <Button asChild size="action">
        <OutOfScope disabled={soldOut}>{soldOut ? 'ESGOTADO' : 'COMPRAR'}</OutOfScope>
      </Button>
      <Button asChild size="action" variant="outline-primary" className="font-medium">
        <FavoriteButton nftId={nftId}>
          <HeartIcon className="size-5" /> Favoritar
        </FavoriteButton>
      </Button>
    </div>
  )
}
