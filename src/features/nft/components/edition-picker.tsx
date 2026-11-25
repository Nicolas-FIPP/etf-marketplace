import { cn } from 'cn'
import { useId } from 'react'
import type { Nft } from '@/contracts/nft'

interface EditionPickerProps {
  editions: Nft['editions']
  selected?: string
  onSelect: (id: string) => void
}

export function EditionPicker({ editions, selected, onSelect }: EditionPickerProps) {
  const groupName = useId()

  return (
    <fieldset>
      <legend className="text-[15px] leading-4 font-bold">Edição:</legend>
      <div className="flex gap-1.5 pt-3">
        {editions.map(({ id, name, available }) => (
          <label
            key={id}
            className={cn(
              'grid h-7 cursor-pointer place-items-center rounded-[50%] border border-border px-[5px] text-sm text-muted-foreground has-checked:border-highlight has-checked:font-bold has-checked:text-highlight has-focus-visible:outline-2',
              available === 0 && 'cursor-not-allowed line-through opacity-60',
            )}
          >
            <input
              type="radio"
              name={groupName}
              className="sr-only"
              aria-label={available === 0 ? `${name} esgotada` : name}
              checked={id === selected}
              disabled={available === 0}
              onChange={() => onSelect(id)}
            />
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
