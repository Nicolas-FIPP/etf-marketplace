import { Link } from '@tanstack/react-router'
import { sumBy } from 'es-toolkit'
import type { ReactNode } from 'react'
import { useCartItems } from '../queries'
import { cart } from './cart.styles'

interface CartLinkProps {
  className?: string
  children: ReactNode
}

export function CartLink({ className, children }: CartLinkProps) {
  const { data: items = [] } = useCartItems()
  const count = sumBy(items, ({ quantity }) => quantity)

  return (
    <Link to="/carrinho" aria-label={`Carrinho, ${count} itens`} className={className}>
      <span className="relative block lg:pr-[7px]">
        {children}
        {count > 0 && (
          <span key={count} className={cart.badge()}>
            {count}
          </span>
        )}
      </span>
    </Link>
  )
}
