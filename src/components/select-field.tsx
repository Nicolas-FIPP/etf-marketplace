import { useController } from 'react-hook-form'
import { Field } from '@/components/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface SelectFieldProps {
  name: string
  label: string
  placeholder?: string
  options: Record<string, string>
  className?: string
}

export function SelectField({
  name,
  label,
  placeholder,
  options,
  className = 'w-full',
}: SelectFieldProps) {
  const { field, fieldState } = useController({ name })

  return (
    <Field label={label} required error={fieldState.error?.message}>
      {(accessibility) => (
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger
            ref={field.ref}
            onBlur={field.onBlur}
            className={`rounded-sm data-[size=default]:h-10 data-[placeholder]:text-subtle ${className}`}
            {...accessibility}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(options).map(([value, text]) => (
              <SelectItem key={value} value={value}>
                {text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
