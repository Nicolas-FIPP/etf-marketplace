import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselDots } from '@/components/ui/carousel'
import { FeaturedSlides, slideLabel } from './featured-slides'
import { useHeroPlugins } from './use-hero-carousel'

export function DesktopHero() {
  return (
    <Carousel
      aria-label="Destaques"
      opts={{ loop: true }}
      plugins={useHeroPlugins()}
      className="mt-8 hidden items-center justify-between gap-6 pl-10 lg:flex"
    >
      <div className="max-w-[600px] *:animate-rise">
        <p className="text-sm leading-4 font-bold tracking-widest">Bem-vindo à Kurio</p>
        <h1 className="mt-2 text-display delay-75">
          SEJA DONO DO FUTURO <br /> DA ARTE DIGITAL
        </h1>
        <p className="mt-1 text-body text-muted-foreground delay-150">
          Descubra NFTs selecionados de criadores emergentes e consagrados. Colecione arte
          digital rara, apoie artistas e tenha uma parte da cultura da internet.
        </p>
        <Button asChild size="cta" className="mt-8 delay-200">
          <Link to="/" hash="catalogo">
            EXPLORAR
          </Link>
        </Button>
        <CarouselDots label={slideLabel} className="mt-11 justify-end gap-2 *:size-2" />
      </div>
      <div className="w-[450px] shrink-0 animate-float">
        <FeaturedSlides size={450} className="size-[450px] rounded-art" />
      </div>
    </Carousel>
  )
}
