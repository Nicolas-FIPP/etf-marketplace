import LogoutIcon from '@/assets/icons/logout.svg?react'
import { Button } from '@/components/ui/button'
import { useUser } from '../queries'
import { useAuthDialog } from '../use-auth-dialog'
import { UserMenu } from './user-menu'

export function AccountButton() {
  const user = useUser()
  const { open } = useAuthDialog()

  if (user) {
    return (
      <UserMenu user={user}>
        <Button size="account">
          <span className="truncate">{user.username}</span>
        </Button>
      </UserMenu>
    )
  }

  return (
    <Button size="account" onClick={() => open('login')}>
      <LogoutIcon /> Entrar
    </Button>
  )
}
