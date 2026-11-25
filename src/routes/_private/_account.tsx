import { createFileRoute, Outlet } from '@tanstack/react-router'
import { AccountNav } from '@/features/account/components/account-nav'

export const Route = createFileRoute('/_private/_account')({
  component: AccountLayout,
})

function AccountLayout() {
  return (
    <div className="mt-8 lg:grid lg:grid-cols-[310px_1fr] lg:items-start lg:gap-7">
      <AccountNav />
      <div className="mt-8 min-w-0 lg:mt-0">
        <Outlet />
      </div>
    </div>
  )
}
