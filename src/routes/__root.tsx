import { createRootRoute, Outlet } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'
import { Footer } from '@/components/layout/footer/footer'
import { Header } from '@/components/layout/header'
import { MobileNav } from '@/components/layout/mobile-nav'
import { useIsMarket } from '@/components/layout/use-is-market'
import { NotFound } from '@/components/not-found'
import { authSearchSchema } from '@/features/auth/auth-view'
import { useSessionLifecycle } from '@/features/auth/use-session-lifecycle'
import { useCartUpdates } from '@/features/cart/use-cart-updates'
import { useNftUpdates } from '@/features/catalog/use-nft-updates'
import { useOrderUpdates } from '@/features/orders/use-order-updates'
import { useSocketConnection } from '@/lib/use-socket-connection'

const AuthDialog = lazy(() => import('@/features/auth/components/auth-dialog'))

export const Route = createRootRoute({
  validateSearch: authSearchSchema,
  component: RootLayout,
  notFoundComponent: () => <NotFound title="Página não encontrada" />,
})

function RootLayout() {
  useNftUpdates()
  useCartUpdates()
  useOrderUpdates()
  useSessionLifecycle()
  useSocketConnection()
  const { auth } = Route.useSearch()
  const hasBottomSheet = useIsMarket()

  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-40 lg:pb-6">
      <Header />
      <main className="flow-root">
        <Outlet />
      </main>
      <Footer />
      {!hasBottomSheet && <MobileNav />}
      <Suspense>{auth && <AuthDialog />}</Suspense>
    </div>
  )
}
