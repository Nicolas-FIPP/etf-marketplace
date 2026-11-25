import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <>
      <MobileHero />
      <DesktopHero />
    </>
  )
}

function DesktopHero() {
  return (
    <section className="mt-8 hidden items-center justify-between gap-6 pl-10 lg:flex">
      <div className="max-w-[600px]">
        <p className="text-sm leading-4 font-bold tracking-widest">Bem-vindo à Kurio</p>
        <h1 className="mt-2 text-[43px] leading-[70px] font-bold">
          SEJA DONO DO FUTURO <br /> DA ARTE DIGITAL
        </h1>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Descubra NFTs selecionados de criadores emergentes e consagrados. Colecione arte
          digital rara, apoie artistas e tenha uma parte da cultura da internet.
        </p>
        <Button asChild className="mt-8 h-10 w-[140px] text-base font-bold">
          <Link to="/" hash="catalogo">
            EXPLORAR
          </Link>
        </Button>
        <Dots className="mt-11 justify-end gap-2 *:size-2" />
      </div>
      <img
        src="/nfts/emerald-ape.webp"
        alt="Emerald Ape, NFT em destaque"
        width={450}
        height={450}
        fetchPriority="high"
        className="size-[450px] shrink rounded-art"
      />
    </section>
  )
}

function MobileHero() {
  return (
    <section className="relative mt-[101px] h-[190px] overflow-hidden rounded-3xl bg-linear-to-r from-primary/45 to-secondary/60 lg:hidden">
      <span className="absolute -top-8 -left-20 size-[248px] rounded-full bg-primary/15" />
      <span className="absolute -top-2.5 left-[73px] size-[248px] rounded-full bg-primary/15" />
      <div className="relative flex justify-between px-4 pt-[5px]">
        <div className="w-[190px] shrink-0">
          <p className="text-xs leading-5 font-medium">Bem-vindo à Kurio</p>
          <h1 className="mt-0.5 text-lg leading-[29px] font-bold">
            SEJA DONO DA CULTURA DIGITAL
          </h1>
          <p className="mt-1.5 text-xs leading-[18px] text-muted-foreground">
            Descubra NFTs selecionados de criadores do mundo todo.
          </p>
          <Link
            to="/"
            hash="catalogo"
            className="flex items-center gap-2 text-xs leading-4 font-bold text-highlight"
          >
            EXPLORAR <ArrowRightIcon />
          </Link>
        </div>
        <div className="relative mt-[5px] size-[138px] shrink-0 max-[413px]:-mr-2 max-[413px]:size-[122px]">
          <img
            src="/nfts/emerald-ape.webp"
            alt="Emerald Ape, NFT em destaque"
            className="size-full rounded-2xl"
          />
          <img
            src="/nfts/sage-nomad.webp"
            alt=""
            className="absolute -bottom-2 left-3.5 size-[58px] rounded-xl"
          />
        </div>
      </div>
      <Dots className="absolute inset-x-0 bottom-[5px] justify-center gap-1.5 *:size-[7px]" />
    </section>
  )
}

function Dots({ className }: { className: string }) {
  return (
    <div aria-hidden className={`flex *:rounded-full *:bg-primary ${className}`}>
      <span />
      <span />
      <span />
    </div>
  )
}
