import { type ComponentProps, useState } from 'react'
import { PasswordToggle } from './password-toggle'
import { TextField } from './text-field'

export function SecretField(props: ComponentProps<typeof TextField>) {
  const [visible, setVisible] = useState(false)

  return (
    <TextField {...props} type={visible ? 'text' : 'password'}>
      <PasswordToggle visible={visible} onToggle={() => setVisible(!visible)} />
    </TextField>
  )
}
