import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react'
import { Carousel, CarouselDots } from '@/components/ui/carousel'
import { FeaturedSlides, slideLabel } from './featured-slides'
import { hero } from './hero.styles'
import { useHeroPlugins } from './use-hero-carousel'

export function MobileHero() {
  return (
    <Carousel
      aria-label="Destaques"
      opts={{ loop: true }}
      plugins={useHeroPlugins()}
      className={hero.banner()}
    >
      <span className={hero.bubble({ class: '-top-8 -left-20 animate-drift' })} />
      <span
        className={hero.bubble({ class: '-top-2.5 left-[73px] animate-drift-slow' })}
      />
      <div className="relative flex justify-between px-4 pt-[5px]">
        <Copy />
        <div className={hero.artwork()}>
          <FeaturedSlides size={138} className="size-full rounded-2xl" />
          <img
            src="/nfts/sage-nomad-400.webp"
            alt=""
            width={58}
            height={58}
            className="absolute -bottom-2 left-3.5 size-[58px] animate-float rounded-xl"
          />
        </div>
      </div>
      <CarouselDots
        label={slideLabel}
        className="absolute inset-x-0 bottom-0 justify-center"
        dotClassName="size-[7px]"
      />
    </Carousel>
  )
}

function Copy() {
  return (
    <div className="w-[190px] shrink-0 max-[389px]:w-[160px]">
      <p className="text-xs leading-5 font-medium">Bem-vindo à Kurio</p>
      <h1 className="mt-0.5 text-subtitle leading-[29px] max-[359px]:text-base max-[359px]:leading-6">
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
