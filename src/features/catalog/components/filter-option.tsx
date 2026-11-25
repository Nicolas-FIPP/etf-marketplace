import { tv } from 'tailwind-variants/lite'

const option = tv({
  base: [
    'flex h-10 cursor-pointer items-center justify-between',
    'text-[15px] text-muted-foreground underline-offset-4',
    'has-checked:text-highlight has-checked:underline has-focus-visible:outline-2',
  ],
})

interface FilterOptionProps {
  label: string
  count?: number
  countClassName?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function FilterOption({
  label,
  count,
  countClassName,
  checked,
  onChange,
}: FilterOptionProps) {
  return (
    <label className={option()}>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
      <span aria-hidden className={countClassName}>
        ({count ?? '–'})
      </span>
    </label>
  )
}
