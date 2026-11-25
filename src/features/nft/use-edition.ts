import { useState } from 'react'
import type { Nft } from '@/contracts/nft'

function findInitialEdition({ editions, defaultEdition }: Nft) {
  const inStock = editions.filter(({ available }) => available > 0)
  return inStock.find(({ id }) => id === defaultEdition) ?? inStock[0]
}

export function useEdition(nft: Nft) {
  const [selectedId, setSelectedId] = useState(() => findInitialEdition(nft)?.id)
  const [requested, setRequested] = useState(1)

  const edition = nft.editions.find(({ id }) => id === selectedId)
  const available = edition?.available ?? 0

  return {
    editionId: edition?.id,
    available,
    quantity: Math.min(requested, available),
    setQuantity: setRequested,
    selectEdition(id: string) {
      setSelectedId(id)
      setRequested(1)
    },
  }
}

export type EditionState = ReturnType<typeof useEdition>
