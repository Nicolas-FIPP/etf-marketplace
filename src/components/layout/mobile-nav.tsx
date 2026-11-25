import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart-filled.svg?react'
import HeartIcon from '@/assets/icons/heart.svg?react'
import HomeIcon from '@/assets/icons/home.svg?react'
import ScanIcon from '@/assets/icons/scan.svg?react'
import TabBar from '@/assets/icons/tab-bar.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { AccountTab } from '@/features/auth/components/account-tab'
import { CartLink } from '@/features/cart/components/cart-link'
import { mobileNav } from './mobile-nav.styles'

export function MobileNav() {
  return (
    <nav aria-label="Navegação inferior" className={mobileNav.root()}>
      <TabBar className={mobileNav.bar()} />
      <OutOfScope aria-label="Escanear" className={mobileNav.scan()}>
        <ScanIcon />
      </OutOfScope>
      <div className="absolute inset-x-0 top-[59px] flex justify-between px-6">
        <div className="flex gap-7">
          <Link
            to="/"
            activeOptions={{ exact: true, includeSearch: false }}
            aria-label="Início"
            className={mobileNav.item()}
          >
            <HomeIcon />
          </Link>
          <Link to="/favoritos" aria-label="Favoritos" className={mobileNav.item()}>
            <HeartIcon />
          </Link>
        </div>
        <div className="flex gap-4">
          <CartLink className={mobileNav.item()}>
            <CartIcon />
          </CartLink>
          <AccountTab className={mobileNav.item()} />
        </div>
      </div>
    </nav>
  )
}
