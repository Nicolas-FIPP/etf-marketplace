import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react'
import { Button } from '@/components/ui/button'

const promos = [
  {
    title: 'Lançamentos gênesis\nde edição limitada',
    text: 'Colecione edições escassas diretamente dos criadores antes da revelação pública.',
    image: '/nfts/emerald-ape.webp',
    tab: 'new',
  },
  {
    title: 'Arte digital selecionada\ne muito mais',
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
          className="relative flex h-[250px] overflow-hidden rounded-lg bg-card"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            className="w-[287px] rounded-art object-cover"
          />
          <span className="absolute top-[142px] -left-[191px] size-64 rounded-full border border-primary" />
          <span className="absolute top-[134px] -left-[199px] size-64 rounded-full border border-primary" />
          <div className="flex flex-1 flex-col items-end justify-center gap-2 pr-[30px] text-right">
            <h2 className="text-lg leading-6 font-bold whitespace-pre">{title}</h2>
            <p className="pl-1 text-sm leading-6 text-muted-foreground">{text}</p>
            <Button asChild className="h-10 w-[140px] shrink-0">
              <Link to="/" search={{ tab }} hash="catalogo">
                Explorar <ArrowRightIcon />
              </Link>
            </Button>
          </div>
        </article>
      ))}
    </section>
  )
}
