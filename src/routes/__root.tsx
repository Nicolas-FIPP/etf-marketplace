import { createRootRoute, Outlet, useMatchRoute } from '@tanstack/react-router'
import { Footer } from '@/components/layout/footer/footer'
import { Header } from '@/components/layout/header'
import { MobileNav } from '@/components/layout/mobile-nav'
import { NotFound } from '@/components/not-found'
import { authSearchSchema } from '@/features/auth/auth-view'
import { AuthDialog } from '@/features/auth/components/auth-dialog'
import { useSessionLifecycle } from '@/features/auth/use-session-lifecycle'
import { useCartUpdates } from '@/features/cart/use-cart-updates'
import { useNftUpdates } from '@/features/catalog/use-nft-updates'
import { useOrderUpdates } from '@/features/orders/use-order-updates'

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
  const matchRoute = useMatchRoute()
  const hasBottomSheet = Boolean(
    matchRoute({ to: '/nfts/$id' }) ||
      matchRoute({ to: '/carrinho' }) ||
      matchRoute({ to: '/pagamento' }),
  )

  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-32 lg:pb-6">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {!hasBottomSheet && <MobileNav />}
      <AuthDialog />
    </div>
  )
}
