import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart-filled.svg?react'
import HeartIcon from '@/assets/icons/heart.svg?react'
import HomeIcon from '@/assets/icons/home.svg?react'
import ScanIcon from '@/assets/icons/scan.svg?react'
import TabBar from '@/assets/icons/tab-bar.svg?react'
import UserIcon from '@/assets/icons/user.svg?react'
import { OutOfScope } from '@/components/out-of-scope'

const ITEM = 'pointer-events-auto grid size-11 place-items-center'

export function MobileNav() {
  return (
    <nav
      aria-label="Navegação inferior"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto h-[126px] max-w-[414px] text-muted-foreground lg:hidden"
    >
      <TabBar className="absolute inset-x-0 bottom-0 h-[95px] w-full text-card drop-shadow-[0_-10px_15px_#0a060473]" />
      <OutOfScope
        aria-label="Escanear"
        className="pointer-events-auto absolute inset-x-0 top-0 mx-auto grid size-[65px] place-items-center rounded-full bg-linear-to-b from-primary/80 to-primary text-foreground"
      >
        <ScanIcon />
      </OutOfScope>
      <div className="absolute inset-x-0 top-[59px] flex justify-between px-6">
        <div className="flex gap-7">
          <Link to="/" aria-label="Início" className={`${ITEM} text-highlight`}>
            <HomeIcon />
          </Link>
          <OutOfScope aria-label="Favoritos" className={ITEM}>
            <HeartIcon />
          </OutOfScope>
        </div>
        <div className="flex gap-4">
          <OutOfScope aria-label="Carrinho" className={ITEM}>
            <CartIcon />
          </OutOfScope>
          <OutOfScope aria-label="Perfil" className={ITEM}>
            <UserIcon />
          </OutOfScope>
        </div>
      </div>
    </nav>
  )
}
