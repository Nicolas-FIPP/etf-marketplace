import { useState } from 'react'
import type { Nft } from '@/contracts/nft'

const DEFAULT_EDITION = 'fifty'

function findDefault(editions: Nft['editions']) {
  const inStock = editions.filter(({ available }) => available > 0)
  const preferred = inStock.find(({ id }) => id === DEFAULT_EDITION) ?? inStock[0]
  return preferred?.id
}

export function useEdition({ editions }: Nft) {
  const [selectedId, setSelectedId] = useState(() => findDefault(editions))
  const [requested, setRequested] = useState(1)

  const edition = editions.find(({ id }) => id === selectedId)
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
