import { cn } from 'cn'

interface FilterGroupProps<Value extends string> {
  title: string
  labels: Record<Value, string>
  counts?: Record<Value, number>
  countsClassName?: string
  selected?: Value[]
  onChange: (selected: Value[]) => void
}

export function FilterGroup<Value extends string>({
  title,
  labels,
  counts,
  countsClassName,
  selected = [],
  onChange,
}: FilterGroupProps<Value>) {
  function toggle(value: Value) {
    const isSelected = selected.includes(value)
    onChange(
      isSelected ? selected.filter((item) => item !== value) : [...selected, value],
    )
  }

  return (
    <fieldset>
      <legend className="text-lg font-bold">{title}</legend>
      <div className="pt-1.5 pl-3">
        {(Object.entries(labels) as [Value, string][]).map(([value, label]) => {
          const isSelected = selected.includes(value)

          return (
            <label
              key={value}
              className={cn(
                'flex h-10 cursor-pointer items-center justify-between text-[15px] text-muted-foreground has-focus-visible:outline-2',
                isSelected && 'text-highlight underline underline-offset-4',
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={isSelected}
                onChange={() => toggle(value)}
              />
              {label}
              <span aria-hidden className={countsClassName}>
                ({counts?.[value] ?? '–'})
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
