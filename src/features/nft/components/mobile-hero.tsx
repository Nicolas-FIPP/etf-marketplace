import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import HeartIcon from '@/assets/icons/heart-outline.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import type { Nft } from '@/contracts/nft'

const ACTION =
  'grid size-[35px] place-items-center rounded-full border border-border bg-card'

export function MobileHero({ nft }: { nft: Nft }) {
  return (
    <div className="-mx-6 bg-secondary/40 px-7 pt-6 lg:hidden">
      <div className="flex justify-between">
        <Link to="/" aria-label="Voltar" className={ACTION}>
          <ChevronLeft className="size-5 text-muted-foreground" />
        </Link>
        <OutOfScope aria-label="Favoritar" className={`${ACTION} text-primary`}>
          <HeartIcon className="size-4" />
        </OutOfScope>
      </div>
      <img
        src={nft.image}
        alt={nft.name}
        className="mx-auto mt-2 aspect-square w-full max-w-[460px] rounded-t-3xl"
      />
    </div>
  )
}
