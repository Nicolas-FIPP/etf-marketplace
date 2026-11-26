import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart.svg?react'
import { AccountButton } from '@/features/auth/components/account-button'
import { CartLink } from '@/features/cart/components/cart-link'
import { SearchSheet } from '@/features/catalog/components/search-sheet'
import { MainNav } from './main-nav'
import { useIsMarket } from './use-is-market'

export function Header() {
  const isMarket = useIsMarket()
  return (
    <header
      data-market={isMarket}
      className="relative hidden h-[69px] [view-transition-name:site-header] border-b border-secondary data-[market=true]:border-transparent lg:block"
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
