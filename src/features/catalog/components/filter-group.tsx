import { FilterOption } from './filter-option'

interface FilterGroupProps<Value extends string> {
  title: string
  labels: Record<Value, string>
  counts?: Record<Value, number>
  countClassName?: string
  selected?: Value[]
  onChange: (selected: Value[]) => void
}

export function FilterGroup<Value extends string>({
  title,
  labels,
  counts,
  countClassName,
  selected = [],
  onChange,
}: FilterGroupProps<Value>) {
  const options = Object.keys(labels) as Value[]

  function toggle(value: Value, checked: boolean) {
    const others = selected.filter((item) => item !== value)
    onChange(checked ? [...others, value] : others)
  }

  return (
    <fieldset>
      <legend className="text-lg font-bold">{title}</legend>
      <div className="pt-1.5 pl-3">
        {options.map((value) => (
          <FilterOption
            key={value}
            label={labels[value]}
            count={counts?.[value]}
            countClassName={countClassName}
            checked={selected.includes(value)}
            onChange={(checked) => toggle(value, checked)}
          />
        ))}
      </div>
    </fieldset>
  )
}
