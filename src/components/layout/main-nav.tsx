import { Link, useMatchRoute } from '@tanstack/react-router'
import { OutOfScope } from '@/components/out-of-scope'

export function MainNav() {
  const matchRoute = useMatchRoute()
  const isMarket = Boolean(
    matchRoute({ to: '/nfts/$id' }) ||
      matchRoute({ to: '/carrinho' }) ||
      matchRoute({ to: '/pagamento' }),
  )

  return (
    <nav
      aria-label="Principal"
      className="absolute top-6 bottom-0 left-[31.3%] flex gap-10"
    >
      <Link to="/" data-current={!isMarket} className="underline-tab border-b-[3px]">
        Início
      </Link>
      <Link
        to="/"
        hash="catalogo"
        data-current={isMarket}
        className="underline-tab border-b-[3px]"
      >
        Mercado
      </Link>
      <OutOfScope className="self-start">Criadores</OutOfScope>
      <OutOfScope className="self-start">Aprenda</OutOfScope>
    </nav>
  )
}
