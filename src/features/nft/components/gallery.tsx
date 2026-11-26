import { useState } from 'react'
import type { Nft } from '@/contracts/nft'
import { thumbnail } from '@/lib/nft-image'
import { Artwork } from './artwork'

export function Gallery({ nft }: { nft: Nft }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="hidden gap-7 lg:flex">
      <div className="space-y-4">
        {nft.gallery.map(({ id, src }, index) => (
          <button
            key={id}
            type="button"
            aria-label={`Imagem ${index + 1}`}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className="block rounded-md outline-primary aria-pressed:outline"
          >
            <img
              src={thumbnail(src)}
              alt=""
              className="size-[100px] rounded-md transition-opacity hover:opacity-80"
            />
          </button>
        ))}
      </div>
      <Artwork
        nftId={nft.id}
        name={nft.name}
        image={nft.gallery[selected]?.src ?? nft.image}
      />
    </div>
  )
}
