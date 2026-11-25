import { createFileRoute } from '@tanstack/react-router'
import { Cart } from '@/features/cart/components/cart'
import { CartHeader } from '@/features/cart/components/cart-header'

export const Route = createFileRoute('/carrinho')({
  component: CartPage,
})

function CartPage() {
  return (
    <div className="max-lg:pb-60">
      <CartHeader />
      <Cart />
    </div>
  )
}
