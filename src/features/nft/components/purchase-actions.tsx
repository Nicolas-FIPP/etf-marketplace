import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'

export function PurchaseActions({ soldOut }: { soldOut: boolean }) {
  return (
    <div className="flex gap-2">
      <Button asChild size="action">
        <OutOfScope disabled={soldOut}>{soldOut ? 'ESGOTADO' : 'COMPRAR'}</OutOfScope>
      </Button>
      <Button asChild size="action" variant="outline-primary" className="font-medium">
        <OutOfScope>
          <HeartIcon className="size-5" /> Favoritar
        </OutOfScope>
      </Button>
    </div>
  )
}
