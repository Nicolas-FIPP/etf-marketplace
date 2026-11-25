import { Link, useMatchRoute } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart.svg?react'
import LogoutIcon from '@/assets/icons/logout.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { SearchSheet } from '@/features/catalog/components/search-sheet'

const NAV_LINK =
  'border-primary data-[current=true]:border-b-[3px] data-[current=true]:font-bold data-[current=true]:text-highlight'

export function Header() {
  const matchRoute = useMatchRoute()
  const isMarket = Boolean(matchRoute({ to: '/nfts/$id' }))

  return (
    <header className="relative hidden h-[69px] items-center justify-between border-b border-secondary pt-6 pb-2.5 lg:flex">
      <Link to="/" className="text-sm font-bold tracking-widest">
        KURIO
      </Link>
      <nav
        aria-label="Principal"
        className="absolute top-6 bottom-0 left-[31.3%] flex gap-10"
      >
        <Link to="/" data-current={!isMarket} className={NAV_LINK}>
          Início
        </Link>
        <Link to="/" hash="catalogo" data-current={isMarket} className={NAV_LINK}>
          Mercado
        </Link>
        <OutOfScope className="self-start">Criadores</OutOfScope>
        <OutOfScope className="self-start">Aprenda</OutOfScope>
      </nav>
      <div className="flex items-center gap-7">
        <SearchSheet />
        <OutOfScope aria-label="Carrinho">
          <CartIcon />
        </OutOfScope>
        <Button asChild className="h-[35px] w-[100px] gap-1 px-0 text-base">
          <OutOfScope>
            <LogoutIcon /> Entrar
          </OutOfScope>
        </Button>
      </div>
    </header>
  )
}
