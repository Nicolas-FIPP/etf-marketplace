import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function EmptyCart() {
  return (
    <section className="grid justify-items-center gap-6 py-32 text-center">
      <h2 className="text-title">Seu carrinho está vazio</h2>
      <Button asChild>
        <Link to="/" hash="catalogo">
          Explorar NFTs
        </Link>
      </Button>
    </section>
  )
}
