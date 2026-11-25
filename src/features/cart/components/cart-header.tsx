import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'

export function CartHeader() {
  return (
    <>
      <header className="relative mx-1 grid h-[35px] place-items-center mt-8 lg:hidden">
        <Link
          to="/"
          aria-label="Voltar"
          className="circle absolute left-0 size-[35px] border bg-card"
        >
          <ChevronLeft className="size-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-bold">Carrinho de NFTs</h1>
      </header>
      <nav
        aria-label="Trilha"
        className="mt-8 mb-3 hidden text-[15px] leading-4 font-bold lg:block"
      >
        <Link to="/">Início</Link> /{' '}
        <Link to="/" hash="catalogo">
          Mercado
        </Link>{' '}
        / Carrinho
      </nav>
    </>
  )
}
