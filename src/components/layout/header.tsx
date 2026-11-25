import { Link, useMatchRoute } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart.svg?react'
import { AccountButton } from '@/features/auth/components/account-button'
import { CartLink } from '@/features/cart/components/cart-link'
import { SearchSheet } from '@/features/catalog/components/search-sheet'
import { MainNav } from './main-nav'

export function Header() {
  const matchRoute = useMatchRoute()
  const isHome = Boolean(matchRoute({ to: '/' }))
  return (
    <header
      data-home={isHome}
      className="relative hidden h-[69px] border-b border-transparent data-[home=true]:border-secondary lg:block"
    >
      <div className="flex h-full items-center justify-between pt-6 pb-2.5">
        <Link to="/" className="text-sm font-bold tracking-widest">
          KURIO
        </Link>
        <MainNav />
        <div className="flex items-center gap-7">
          <SearchSheet />
          <CartLink>
            <CartIcon />
          </CartLink>
          <AccountButton />
        </div>
      </div>
    </header>
  )
}
