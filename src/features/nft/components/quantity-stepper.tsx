import { cn } from 'cn'
import { Minus, Plus } from 'lucide-react'

const BUTTON =
  'grid h-[30px] w-[18px] place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-50 lg:h-12 lg:w-[31px] [&_svg]:size-3 lg:[&_svg]:size-5'

interface QuantityStepperProps {
  quantity: number
  max: number
  onChange: (quantity: number) => void
  className?: string
}

export function QuantityStepper({
  quantity,
  max,
  onChange,
  className,
}: QuantityStepperProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <button
        type="button"
        aria-label="Diminuir quantidade"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        className={BUTTON}
      >
        <Minus />
      </button>
      <output aria-label="Quantidade" className="min-w-3 text-center text-xl">
        {quantity}
      </output>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className={BUTTON}
      >
        <Plus />
      </button>
    </div>
  )
}
