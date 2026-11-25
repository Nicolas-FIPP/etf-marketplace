import { Navigate } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { useUser } from '@/features/auth/queries'
import { EmptyCart } from '@/features/cart/components/empty-cart'
import { useCartItems } from '@/features/cart/queries'
import { useOrders } from '@/features/orders/queries'
import { useWallets } from '@/features/wallets/queries'
import { CheckoutForm } from './checkout-form'
import { CheckoutSkeleton } from './checkout-skeleton'

export function CheckoutPage() {
  const user = useUser()
  const items = useCartItems()
  const wallets = useWallets()
  const orders = useOrders()
  const pending = orders.data?.find(({ status }) => status === 'pending')

  function retry() {
    items.refetch()
    wallets.refetch()
    orders.refetch()
  }

  if (pending) return <Navigate to="/pedidos/$id" params={{ id: pending.id }} replace />
  if (items.isError || wallets.isError || orders.isError) {
    return <ErrorMessage onRetry={retry} />
  }
  if (!user || !items.data || !wallets.data || !orders.data) return <CheckoutSkeleton />
  if (items.data.length === 0) return <EmptyCart />

  return <CheckoutForm user={user} wallets={wallets.data} items={items.data} />
}
