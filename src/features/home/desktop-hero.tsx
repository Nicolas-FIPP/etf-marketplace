import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Dots } from './dots'
import { useSlides } from './use-slides'

export function DesktopHero() {
  const { index, slide, setIndex } = useSlides()

  return (
    <section className="mt-8 hidden items-center justify-between gap-6 pl-10 lg:flex">
      <div className="max-w-[600px]">
        <p className="text-sm leading-4 font-bold tracking-widest">Bem-vindo à Kurio</p>
        <h1 className="mt-2 text-display">
          SEJA DONO DO FUTURO <br /> DA ARTE DIGITAL
        </h1>
        <p className="mt-1 text-body text-muted-foreground">
          Descubra NFTs selecionados de criadores emergentes e consagrados. Colecione arte
          digital rara, apoie artistas e tenha uma parte da cultura da internet.
        </p>
        <Button asChild size="cta" className="mt-8">
          <Link to="/" hash="catalogo">
            EXPLORAR
          </Link>
        </Button>
        <Dots
          index={index}
          onSelect={setIndex}
          className="mt-11 justify-end gap-2 *:size-2"
        />
      </div>
      <Link to="/nfts/$id" params={{ id: slide.id }}>
        <img
          key={slide.id}
          src={slide.image}
          alt={`${slide.name}, NFT em destaque`}
          width={450}
          height={450}
          fetchPriority="high"
          className="size-[450px] animate-in rounded-art duration-500 zoom-in-95"
        />
      </Link>
    </section>
  )
}
