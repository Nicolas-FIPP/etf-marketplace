import { Link } from '@tanstack/react-router'
import { Heart, House, ScanLine, ShoppingCart, User } from 'lucide-react'
import { OutOfScope } from '@/components/out-of-scope'

export function MobileNav() {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-40 grid h-24 grid-cols-5 place-items-center rounded-t-[32px] bg-card text-muted-foreground lg:hidden"
    >
      <Link to="/" aria-label="Início" className="text-highlight">
        <House className="fill-current" />
      </Link>
      <OutOfScope aria-label="Favoritos">
        <Heart className="fill-current" />
      </OutOfScope>
      <OutOfScope
        aria-label="Escanear"
        className="-mt-16 grid size-16 place-items-center rounded-full bg-primary text-foreground"
      >
        <ScanLine />
      </OutOfScope>
      <OutOfScope aria-label="Carrinho">
        <ShoppingCart className="fill-current" />
      </OutOfScope>
      <OutOfScope aria-label="Perfil">
        <User className="fill-current" />
      </OutOfScope>
    </nav>
  )
}
