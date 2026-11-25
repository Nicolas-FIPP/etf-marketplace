import { useId } from 'react'
import { tv } from 'tailwind-variants/lite'
import type { Nft } from '@/contracts/nft'
import type { EditionState } from '../use-edition'

const option = tv({
  base: [
    'grid h-7 cursor-pointer place-items-center px-[5px]',
    'rounded-[50%] border text-sm text-muted-foreground',
    'has-checked:border-highlight has-checked:font-bold has-checked:text-highlight',
    'has-disabled:cursor-not-allowed has-disabled:line-through has-disabled:opacity-60',
    'has-focus-visible:outline-2',
  ],
})

interface EditionPickerProps {
  nft: Nft
  edition: EditionState
}

export function EditionPicker({ nft, edition }: EditionPickerProps) {
  const groupName = useId()

  return (
    <fieldset>
      <legend className="text-label">Edição:</legend>
      <div className="flex gap-1.5 pt-3">
        {nft.editions.map(({ id, name, available }) => {
          const soldOut = available === 0

          return (
            <label key={id} className={option()}>
              <input
                type="radio"
                name={groupName}
                className="sr-only"
                aria-label={soldOut ? `${name} esgotada` : name}
                checked={id === edition.editionId}
                disabled={soldOut}
                onChange={() => edition.selectEdition(id)}
              />
              {name}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
