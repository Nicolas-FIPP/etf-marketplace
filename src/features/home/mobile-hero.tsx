import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react'
import type { slides } from './content'
import { Dots } from './dots'
import { hero } from './hero.styles'
import { useSlides } from './use-slides'

export function MobileHero() {
  const { index, slide, setIndex } = useSlides()

  return (
    <section className={hero.banner()}>
      <span className={hero.bubble({ class: '-top-8 -left-20' })} />
      <span className={hero.bubble({ class: '-top-2.5 left-[73px]' })} />
      <div className="relative flex justify-between px-4 pt-[5px]">
        <Copy />
        <Artwork {...slide} />
      </div>
      <Dots
        index={index}
        onSelect={setIndex}
        className="absolute inset-x-0 bottom-[5px] justify-center gap-1.5 *:size-[7px]"
      />
    </section>
  )
}

function Copy() {
  return (
    <div className="w-[190px] shrink-0">
      <p className="text-xs leading-5 font-medium">Bem-vindo à Kurio</p>
      <h1 className="mt-0.5 text-subtitle leading-[29px]">
        SEJA DONO DA CULTURA DIGITAL
      </h1>
      <p className="mt-1.5 text-xs leading-[18px] text-muted-foreground">
        Descubra NFTs selecionados de criadores do mundo todo.
      </p>
      <Link
        to="/"
        hash="catalogo"
        className="flex items-center gap-2 text-caption font-bold text-highlight"
      >
        EXPLORAR <ArrowRightIcon />
      </Link>
    </div>
  )
}

function Artwork({ id, name, image }: (typeof slides)[number]) {
  return (
    <div className={hero.artwork()}>
      <img
        key={id}
        src={image}
        alt={`${name}, NFT em destaque`}
        width={150}
        height={150}
        fetchPriority="high"
        className="size-full animate-in rounded-2xl duration-500 zoom-in-95"
      />
      <img
        src="/nfts/sage-nomad.webp"
        alt=""
        width={58}
        height={58}
        className="absolute -bottom-2 left-3.5 size-[58px] rounded-xl"
      />
    </div>
  )
}
