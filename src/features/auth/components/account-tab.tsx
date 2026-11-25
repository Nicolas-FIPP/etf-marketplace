import type { ComponentProps } from 'react'
import UserIcon from '@/assets/icons/user.svg?react'
import { useUser } from '../queries'
import { useAuthDialog } from '../use-auth-dialog'
import { UserMenu } from './user-menu'

export function AccountTab(props: ComponentProps<'button'>) {
  const user = useUser()
  const { open } = useAuthDialog()

  if (user) {
    return (
      <UserMenu user={user}>
        <button type="button" aria-label="Minha conta" {...props}>
          <UserIcon />
        </button>
      </UserMenu>
    )
  }

  return (
    <button type="button" aria-label="Entrar" onClick={() => open('login')} {...props}>
      <UserIcon />
    </button>
  )
}
