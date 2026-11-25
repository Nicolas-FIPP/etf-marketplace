import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import { FormField } from './form-field'

export function PasswordField(props: ComponentProps<typeof FormField>) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? Eye : EyeOff

  return (
    <FormField {...props} type={visible ? 'text' : 'password'}>
      <button
        type="button"
        aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-3 text-subtle"
      >
        <Icon className="size-5" />
      </button>
    </FormField>
  )
}
