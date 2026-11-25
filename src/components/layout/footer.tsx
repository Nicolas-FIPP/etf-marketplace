import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const benefits = [
  {
    initial: 'W',
    title: 'Segurança da carteira',
    text: 'Proteja sua carteira e colecione arte digital verificada com confiança.',
  },
  {
    initial: 'C',
    title: 'Criadores em destaque',
    text: 'Conheça artistas, estúdios e comunidades que moldam a cultura digital na rede.',
  },
  {
    initial: 'D',
    title: 'Alertas de lançamentos',
    text: 'Receba calendários de cunhagem, novidades de listas de acesso e análises do mercado.',
  },
]

const columns = [
  {
    title: 'Meu perfil',
    items: [
      'Meu perfil',
      'Minha coleção',
      'Atividade',
      'Estúdio do criador',
      'Lista de interesse',
    ],
  },
  {
    title: 'Central de ajuda',
    items: [
      'Central de ajuda',
      'Como comprar NFTs',
      'Carteira e segurança',
      'Política do mercado',
      'Denunciar item',
    ],
  },
  {
    title: 'Coleções',
    items: ['Arte digital', 'Fotografia', 'Música', 'Arte 3D', 'Utilidade'],
  },
  {
    title: 'Redes sociais',
    items: ['Facebook', 'Instagram', 'X', 'LinkedIn', 'YouTube'],
  },
]

export function Footer() {
  return (
    <footer className="mt-24 hidden lg:block">
      <div className="bg-card">
        <div className="grid grid-cols-4 gap-5 px-5 py-8">
          {benefits.map(({ initial, title, text }) => (
            <section key={title} className="border-r-2 border-primary/50 px-7">
              <span className="grid size-[74px] place-items-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                {initial}
              </span>
              <h2 className="mt-3 text-base font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-[22px] text-muted-foreground">{text}</p>
            </section>
          ))}
          <Newsletter />
        </div>
        <div className="grid grid-cols-4 items-center gap-5 bg-secondary px-8 py-6 text-sm">
          <strong className="tracking-widest">KURIO</strong>
          <p>Feito para colecionadores, criadores e cultura</p>
          <p>contato@email.com</p>
          <p>+55 11 4002 8922</p>
        </div>
        <div className="grid grid-cols-4 gap-5 px-8 py-8">
          {columns.map(({ title, items }) => (
            <section key={title}>
              <h2 className="text-lg font-bold">{title}</h2>
              <ul className="text-sm leading-[30px]">
                {items.map((item) => (
                  <li key={item}>
                    <OutOfScope className="hover:text-highlight">{item}</OutOfScope>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <p className="py-4 text-center text-sm">
        © 2026 Kurio. Propriedade digital para todos.
      </p>
    </footer>
  )
}

function Newsletter() {
  return (
    <section>
      <h2 className="text-lg leading-tight font-bold">
        Antecipe-se ao próximo lançamento
      </h2>
      <div className="mt-4 flex">
        <Input
          type="email"
          aria-label="E-mail para novidades"
          placeholder="digite seu e-mail..."
          className="h-10 rounded-r-none border-0 bg-secondary"
        />
        <Button asChild className="h-10 rounded-l-none font-bold">
          <OutOfScope>Enviar</OutOfScope>
        </Button>
      </div>
      <p className="mt-4 text-[13px] leading-[22px] text-muted-foreground">
        Receba lançamentos selecionados, histórias de criadores e novidades do mercado.
      </p>
    </section>
  )
}
