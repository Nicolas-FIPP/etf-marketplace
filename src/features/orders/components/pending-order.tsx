import { LoaderCircle } from 'lucide-react'

export function PendingOrder({ title }: { title: string }) {
  return (
    <section role="status" className="grid justify-items-center gap-6 py-32 text-center">
      <LoaderCircle className="size-10 animate-spin text-primary" />
      <h1 className="text-title">{title}</h1>
      <p className="text-muted-foreground">
        Você pode recarregar a página: seu pedido não será duplicado.
      </p>
    </section>
  )
}
