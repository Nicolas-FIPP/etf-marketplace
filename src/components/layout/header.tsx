import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { AccountButton } from '@/features/auth/components/account-button'
import { SearchSheet } from '@/features/catalog/components/search-sheet'
import { MainNav } from './main-nav'

export function Header() {
  return (
    <header className="relative hidden h-[69px] border-b border-secondary lg:block">
      <div className="flex h-full items-center justify-between pt-6 pb-2.5">
        <Link to="/" className="text-sm font-bold tracking-widest">
          KURIO
        </Link>
        <MainNav />
        <div className="flex items-center gap-7">
          <SearchSheet />
          <OutOfScope aria-label="Carrinho">
            <CartIcon />
          </OutOfScope>
          <AccountButton />
        </div>
      </div>
    </header>
  )
}
