import SearchIcon from '@/assets/icons/search.svg?react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

import { nftTransition } from '@/lib/nft-transition'

interface ArtworkProps {
  nftId: string
  name: string
  image: string
}

export function Artwork({ nftId, name, image }: ArtworkProps) {
  return (
    <Dialog>
      <div className="relative mt-0.5 size-[444px] rounded-md bg-card p-5">
        <img
          key={image}
          src={image}
          style={nftTransition(nftId)}
          alt={name}
          width={404}
          height={404}
          fetchPriority="high"
          className="size-full animate-in rounded-3xl duration-300 fade-in"
        />
        <DialogTrigger
          aria-label="Ampliar imagem"
          className="circle absolute top-3 right-3 size-[30px] bg-card"
        >
          <SearchIcon />
        </DialogTrigger>
      </div>
      <DialogContent aria-describedby={undefined} className="bg-card">
        <DialogTitle>{name}</DialogTitle>
        <img src={image} alt={name} className="w-full rounded-2xl" />
      </DialogContent>
    </Dialog>
  )
}
