import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function NotFound({ title }: { title: string }) {
  return (
    <section className="grid justify-items-center gap-6 py-32 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <Button asChild>
        <Link to="/">Voltar ao início</Link>
      </Button>
    </section>
  )
}
