import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mt-28 flex items-center justify-between gap-6 overflow-hidden rounded-3xl bg-linear-to-br from-primary/50 to-card p-4 lg:mt-8 lg:rounded-none lg:bg-none lg:p-0 lg:pl-10">
      <div className="max-w-[600px]">
        <p className="text-xs font-medium lg:text-sm lg:font-bold lg:tracking-widest">
          Bem-vindo à Kurio
        </p>
        <h1 className="mt-2 text-lg font-bold uppercase lg:text-[43px] lg:leading-[70px]">
          Seja dono <span className="lg:hidden">da cultura digital</span>
          <span className="hidden lg:inline">
            do futuro <br /> da arte digital
          </span>
        </h1>
        <p className="mt-1 text-xs leading-[18px] text-muted-foreground lg:text-sm lg:leading-6">
          <span className="lg:hidden">
            Descubra NFTs selecionados de criadores do mundo todo.
          </span>
          <span className="hidden lg:inline">
            Descubra NFTs selecionados de criadores emergentes e consagrados. Colecione
            arte digital rara, apoie artistas e tenha uma parte da cultura da internet.
          </span>
        </p>
        <Button
          asChild
          className="mt-4 font-bold lg:mt-8 lg:h-10 lg:w-[140px] lg:text-base"
        >
          <Link to="/" hash="catalogo">
            EXPLORAR
          </Link>
        </Button>
      </div>
      <img
        src="/nfts/emerald-ape.webp"
        alt="Emerald Ape, NFT em destaque"
        width={450}
        height={450}
        fetchPriority="high"
        className="size-32 shrink-0 rounded-2xl sm:size-56 lg:size-[450px] lg:rounded-art"
      />
    </section>
  )
}
