import { cn } from 'cn'
import { slides } from './content'

interface DotsProps {
  index: number
  onSelect: (index: number) => void
  className: string
}

export function Dots({ index, onSelect, className }: DotsProps) {
  return (
    <div className={cn('flex', className)}>
      {slides.map(({ id, name }, position) => (
        <button
          key={id}
          type="button"
          aria-label={`Ver destaque ${name}`}
          aria-pressed={position === index}
          onClick={() => onSelect(position)}
          className="rounded-full bg-primary aria-pressed:scale-125"
        />
      ))}
    </div>
  )
}
