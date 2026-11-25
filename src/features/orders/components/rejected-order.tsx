import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function RejectedOrder() {
  return (
    <section role="alert" className="grid justify-items-center gap-6 py-32 text-center">
      <h1 className="text-title">Pagamento recusado</h1>
      <p className="text-muted-foreground">
        Nenhum valor foi cobrado e seus itens continuam no carrinho.
      </p>
      <Button asChild>
        <Link to="/carrinho">Voltar ao carrinho</Link>
      </Button>
    </section>
  )
}
