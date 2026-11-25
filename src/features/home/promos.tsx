import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const promos = [
  {
    title: 'Lançamentos gênesis de edição limitada',
    text: 'Colecione edições escassas diretamente dos criadores antes da revelação pública.',
    image: '/nfts/emerald-ape.webp',
    tab: 'new',
  },
  {
    title: 'Arte digital selecionada e muito mais',
    text: 'Explore novos artistas, coleções verificadas e obras digitais que definem a cultura.',
    image: '/nfts/neon-vessel.webp',
    tab: 'trending',
  },
] as const

export function Promos() {
  return (
    <section aria-label="Promoções" className="hidden gap-7 lg:grid lg:grid-cols-2">
      {promos.map(({ title, text, image, tab }) => (
        <article
          key={title}
          className="flex min-h-[250px] overflow-hidden rounded-lg bg-card"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            className="w-[287px] rounded-art object-cover"
          />
          <div className="flex flex-1 flex-col items-end justify-center gap-3 py-5 pr-7 pl-3 text-right">
            <h2 className="text-lg leading-6 font-bold text-balance">{title}</h2>
            <p className="text-sm leading-6 text-muted-foreground">{text}</p>
            <Button asChild className="h-10 w-[140px]">
              <Link to="/" search={{ tab }} hash="catalogo">
                Explorar <ArrowRight />
              </Link>
            </Button>
          </div>
        </article>
      ))}
    </section>
  )
}
