import { type ComponentProps, useState } from 'react'
import { FormField } from './form-field'
import { PasswordToggle } from './password-toggle'

export function PasswordField(props: ComponentProps<typeof FormField>) {
  const [visible, setVisible] = useState(false)

  return (
    <FormField {...props} type={visible ? 'text' : 'password'}>
      <PasswordToggle visible={visible} onToggle={() => setVisible(!visible)} />
    </FormField>
  )
}
