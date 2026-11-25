import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart-filled.svg?react'
import HeartIcon from '@/assets/icons/heart.svg?react'
import HomeIcon from '@/assets/icons/home.svg?react'
import ScanIcon from '@/assets/icons/scan.svg?react'
import TabBar from '@/assets/icons/tab-bar.svg?react'
import UserIcon from '@/assets/icons/user.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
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
            aria-label="Início"
            className={mobileNav.item({ class: 'text-highlight' })}
          >
            <HomeIcon />
          </Link>
          <OutOfScope aria-label="Favoritos" className={mobileNav.item()}>
            <HeartIcon />
          </OutOfScope>
        </div>
        <div className="flex gap-4">
          <OutOfScope aria-label="Carrinho" className={mobileNav.item()}>
            <CartIcon />
          </OutOfScope>
          <OutOfScope aria-label="Perfil" className={mobileNav.item()}>
            <UserIcon />
          </OutOfScope>
        </div>
      </div>
    </nav>
  )
}
