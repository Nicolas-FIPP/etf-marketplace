import { createRootRoute, Outlet, useMatchRoute } from '@tanstack/react-router'
import { Footer } from '@/components/layout/footer/footer'
import { Header } from '@/components/layout/header'
import { MobileNav } from '@/components/layout/mobile-nav'
import { NotFound } from '@/components/not-found'
import { useNftUpdates } from '@/features/catalog/use-nft-updates'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => <NotFound title="Página não encontrada" />,
})

function RootLayout() {
  useNftUpdates()
  const matchRoute = useMatchRoute()
  const hasBuyBar = Boolean(matchRoute({ to: '/nfts/$id' }))

  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-32 lg:pb-6">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {!hasBuyBar && <MobileNav />}
    </div>
  )
}
