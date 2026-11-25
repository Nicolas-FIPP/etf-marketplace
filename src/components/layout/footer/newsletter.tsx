import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  return (
    <section className="pr-[30px] pl-4">
      <h2 className="pt-1 text-subtitle leading-4">Antecipe-se ao próximo lançamento</h2>
      <div className="mt-4 flex">
        <Input
          type="email"
          aria-label="E-mail para novidades"
          placeholder="digite seu e-mail..."
          className="h-10 rounded-r-none border-0 bg-secondary"
        />
        <Button asChild className="h-10 w-[85px] rounded-l-none text-lg font-bold">
          <OutOfScope>Enviar</OutOfScope>
        </Button>
      </div>
      <p className="mt-4 text-note text-muted-foreground">
        Receba lançamentos selecionados, histórias de criadores e novidades do mercado.
      </p>
    </section>
  )
}
