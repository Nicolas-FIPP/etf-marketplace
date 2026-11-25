import SearchIcon from '@/assets/icons/search.svg?react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

interface ArtworkProps {
  name: string
  image: string
}

export function Artwork({ name, image }: ArtworkProps) {
  return (
    <Dialog>
      <div className="relative mt-0.5 size-[444px] rounded-md bg-card p-5">
        <img
          src={image}
          alt={name}
          width={404}
          height={404}
          fetchPriority="high"
          className="size-full rounded-3xl"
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
