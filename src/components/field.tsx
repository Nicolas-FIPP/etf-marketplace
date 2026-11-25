import { type ReactNode, useId } from 'react'

interface FieldProps {
  label: string
  hideLabel?: boolean
  required?: boolean
  error?: string
  children: (props: {
    id: string
    'aria-invalid': boolean
    'aria-describedby'?: string
  }) => ReactNode
}

export function Field({ label, hideLabel, required, error, children }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[15px] leading-4">
        <span className={hideLabel ? 'opacity-0' : undefined}>{label}</span>
        {required && (
          <span aria-hidden className="ml-0.5 text-lg leading-0 text-destructive">
            *
          </span>
        )}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1 text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
