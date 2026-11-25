import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuantityStepperProps {
  quantity: number
  available: number
  onChange: (quantity: number) => void
  size?: 'step' | 'cart-step'
}

export function QuantityStepper({
  quantity,
  available,
  onChange,
  size = 'step',
}: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-3 text-foreground">
      <Button
        size={size}
        aria-label="Diminuir quantidade"
        disabled={quantity <= 1}
        onClick={() => onChange(Math.min(quantity - 1, Math.max(available, 1)))}
      >
        <Minus />
      </Button>
      <output aria-label="Quantidade" className="min-w-3 text-center text-xl">
        <span key={quantity} className="inline-block animate-pop">
          {quantity}
        </span>
      </output>
      <Button
        size={size}
        aria-label="Aumentar quantidade"
        disabled={quantity >= available}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  )
}
