import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  trail: string
  backTo: '/' | '/carrinho'
}

export function PageHeader({ title, trail, backTo }: PageHeaderProps) {
  return (
    <>
      <header className="relative mx-1 mt-8 grid min-h-[35px] place-items-center px-10 lg:hidden">
        <Link
          to={backTo}
          aria-label="Voltar"
          className="circle absolute top-0 left-0 size-[35px] border bg-card"
        >
          <ChevronLeft className="size-5 text-muted-foreground" />
        </Link>
        <h1 className="text-center text-xl font-bold max-sm:text-lg">{title}</h1>
      </header>
      <nav
        aria-label="Trilha"
        className="mt-8 mb-3 hidden text-[15px] leading-4 font-bold lg:block"
      >
        <Link to="/">Início</Link> /{' '}
        <Link to="/" hash="catalogo">
          Mercado
        </Link>{' '}
        / {trail}
      </nav>
    </>
  )
}
