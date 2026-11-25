import type { CartItem } from '@/contracts/cart'
import { cart } from './cart.styles'
import { CartRow } from './cart-row'

export function CartTable({ items }: { items: CartItem[] }) {
  return (
    <section aria-label="Itens do carrinho" className="mx-1 mt-5 lg:mx-0 lg:mt-0">
      <div className={cart.columns({ class: 'hidden leading-4 font-medium lg:grid' })}>
        <span className="font-bold">NFTs</span>
        <span>Preço</span>
        <span className="font-bold">Edições</span>
        <span>Total</span>
      </div>
      <ul className="space-y-5 lg:mt-3 lg:space-y-3 lg:border-t lg:border-primary/30 lg:pt-3">
        {items.map((item) => (
          <li key={item.id}>
            <CartRow item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}
