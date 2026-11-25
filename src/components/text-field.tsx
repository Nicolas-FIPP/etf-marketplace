import type { ComponentProps } from 'react'
import { useController } from 'react-hook-form'
import { Field } from '@/components/field'
import { Input } from '@/components/ui/input'

interface TextFieldProps extends ComponentProps<'input'> {
  name: string
  label: string
  hideLabel?: boolean
}

export function TextField({
  name,
  label,
  hideLabel,
  required,
  children,
  ...props
}: TextFieldProps) {
  const { field, fieldState } = useController({ name })

  return (
    <Field
      label={label}
      hideLabel={hideLabel}
      required={required}
      error={fieldState.error?.message}
    >
      {(accessibility) => (
        <div className="relative">
          <Input
            className="h-10 rounded-sm text-sm placeholder:text-subtle"
            {...accessibility}
            {...props}
            {...field}
          />
          {children}
        </div>
      )}
    </Field>
  )
}
