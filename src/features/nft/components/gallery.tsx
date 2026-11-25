import { useState } from 'react'
import SearchIcon from '@/assets/icons/search.svg?react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { Nft } from '@/contracts/nft'

const VIEWS = [1, 2, 3, 4]

export function Gallery({ nft }: { nft: Nft }) {
  const [selected, setSelected] = useState(2)

  return (
    <div className="hidden gap-7 lg:flex">
      <div className="space-y-4">
        {VIEWS.map((view) => (
          <button
            key={view}
            type="button"
            aria-label={`Imagem ${view}`}
            aria-pressed={view === selected}
            onClick={() => setSelected(view)}
            className="block size-[100px] overflow-hidden rounded-md aria-pressed:outline aria-pressed:outline-primary"
          >
            <img src={nft.image} alt="" className="size-full" />
          </button>
        ))}
      </div>
      <Dialog>
        <div className="relative mt-0.5 size-[444px] rounded-md bg-card p-5">
          <img
            src={nft.image}
            alt={nft.name}
            width={404}
            height={404}
            fetchPriority="high"
            className="size-full rounded-3xl"
          />
          <DialogTrigger
            aria-label="Ampliar imagem"
            className="absolute top-3 right-3 grid size-[30px] place-items-center rounded-full bg-card"
          >
            <SearchIcon />
          </DialogTrigger>
        </div>
        <DialogContent aria-describedby={undefined} className="bg-card">
          <DialogTitle>{nft.name}</DialogTitle>
          <img src={nft.image} alt={nft.name} className="w-full rounded-2xl" />
        </DialogContent>
      </Dialog>
    </div>
  )
}
