import { Link } from '@tanstack/react-router'
import { LogOut, ShoppingCart } from 'lucide-react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { SearchForm } from '@/features/catalog/components/search-form'

export function Header() {
  return (
    <header className="hidden h-[69px] items-center justify-between border-b border-secondary pt-6 pb-2 lg:flex">
      <Link to="/" className="text-sm font-bold tracking-widest">
        KURIO
      </Link>
      <nav aria-label="Principal" className="flex items-start gap-10 self-start">
        <Link
          to="/"
          className="relative pb-5 text-foreground data-[status=active]:font-bold data-[status=active]:text-highlight data-[status=active]:after:absolute data-[status=active]:after:inset-x-0 data-[status=active]:after:-bottom-px data-[status=active]:after:h-[3px] data-[status=active]:after:bg-primary"
        >
          Início
        </Link>
        <Link to="/" hash="catalogo" activeOptions={{ includeHash: true }}>
          Mercado
        </Link>
        <OutOfScope>Criadores</OutOfScope>
        <OutOfScope>Aprenda</OutOfScope>
      </nav>
      <div className="flex items-center gap-4">
        <SearchForm className="w-56" />
        <OutOfScope aria-label="Carrinho">
          <ShoppingCart />
        </OutOfScope>
        <Button asChild className="h-9 px-2.5 text-base">
          <OutOfScope>
            <LogOut /> Entrar
          </OutOfScope>
        </Button>
      </div>
    </header>
  )
}
