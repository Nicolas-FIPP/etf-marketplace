import { useController } from 'react-hook-form'
import { Field } from '@/components/field'

interface TextareaFieldProps {
  name: string
  label: string
}

export function TextareaField({ name, label }: TextareaFieldProps) {
  const { field, fieldState } = useController({ name })

  return (
    <Field label={label} error={fieldState.error?.message}>
      {(accessibility) => (
        <textarea
          className="h-[152px] w-full max-w-[350px] rounded-sm border border-input bg-transparent p-3 text-sm"
          {...accessibility}
          {...field}
        />
      )}
    </Field>
  )
}
