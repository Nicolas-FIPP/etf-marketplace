import type { Nft } from '@/contracts/nft'

export function TokenInfo({ nft }: { nft: Nft }) {
  return (
    <ul className="space-y-3 text-[15px] leading-5 text-subtle">
      <li>ID do token: {nft.tokenId}</li>
      <li>Coleção: {nft.series}</li>
      <li>Atributos: {nft.attributes.join(', ')}</li>
    </ul>
  )
}
