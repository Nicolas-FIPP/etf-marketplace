import { type ComponentProps, useId } from 'react'
import { Input } from '@/components/ui/input'

interface FormFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

export function FormField({ label, error, children, ...props }: FormFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          placeholder={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {children}
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
