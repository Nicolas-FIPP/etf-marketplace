import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { EditionState } from '../use-edition'

export function QuantityStepper({ edition }: { edition: EditionState }) {
  const { quantity, available, setQuantity } = edition

  return (
    <div className="flex items-center gap-3 text-foreground">
      <Button
        size="step"
        aria-label="Diminuir quantidade"
        disabled={quantity <= 1}
        onClick={() => setQuantity(quantity - 1)}
      >
        <Minus />
      </Button>
      <output aria-label="Quantidade" className="min-w-3 text-center text-xl">
        {quantity}
      </output>
      <Button
        size="step"
        aria-label="Aumentar quantidade"
        disabled={quantity >= available}
        onClick={() => setQuantity(quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  )
}
