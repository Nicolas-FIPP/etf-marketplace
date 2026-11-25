import { Link } from '@tanstack/react-router'
import CartIcon from '@/assets/icons/cart.svg?react'
import LogoutIcon from '@/assets/icons/logout.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { SearchSheet } from '@/features/catalog/components/search-sheet'

export function Header() {
  return (
    <header className="relative hidden h-[69px] items-center justify-between border-b border-secondary pt-6 pb-2.5 lg:flex">
      <Link to="/" className="text-sm font-bold tracking-widest">
        KURIO
      </Link>
      <nav
        aria-label="Principal"
        className="absolute top-6 bottom-0 left-[31.3%] flex gap-10"
      >
        <Link
          to="/"
          activeOptions={{ includeSearch: false }}
          className="border-primary data-[status=active]:border-b-[3px] data-[status=active]:font-bold data-[status=active]:text-highlight"
        >
          Início
        </Link>
        <Link
          to="/"
          hash="catalogo"
          activeProps={{ 'aria-current': undefined, 'data-status': undefined }}
        >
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
