import { Slot } from 'radix-ui'
import { lazy, Suspense, useState } from 'react'
import type { UserMenuProps } from './user-menu-content'

const UserMenuContent = lazy(() => import('./user-menu-content'))

export function UserMenu({ user, children }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const pendingTrigger = <Slot.Root onClick={() => setOpen(true)}>{children}</Slot.Root>

  return (
    <Suspense fallback={pendingTrigger}>
      <UserMenuContent user={user} open={open} onOpenChange={setOpen}>
        {children}
      </UserMenuContent>
    </Suspense>
  )
}
