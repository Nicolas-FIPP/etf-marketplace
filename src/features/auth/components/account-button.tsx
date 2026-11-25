import { lazy, Suspense } from 'react'
import LogoutIcon from '@/assets/icons/logout.svg?react'
import { Button } from '@/components/ui/button'
import { useUser } from '../queries'
import { useAuthDialog } from '../use-auth-dialog'

const UserMenu = lazy(() => import('./user-menu'))

export function AccountButton() {
  const user = useUser()
  const { open } = useAuthDialog()

  if (user) {
    return (
      <Suspense>
        <UserMenu user={user}>
          <Button size="account">
            <span className="truncate">{user.username}</span>
          </Button>
        </UserMenu>
      </Suspense>
    )
  }

  return (
    <Button size="account" onClick={() => open('login')}>
      <LogoutIcon /> Entrar
    </Button>
  )
}
