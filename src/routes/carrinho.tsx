import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { Cart } from '@/features/cart/components/cart'

export const Route = createFileRoute('/carrinho')({
  component: CartPage,
})

function CartPage() {
  return (
    <div className="max-lg:pb-60">
      <PageHeader title="Carrinho de NFTs" trail="Carrinho" backTo="/" />
      <Cart />
    </div>
  )
}
