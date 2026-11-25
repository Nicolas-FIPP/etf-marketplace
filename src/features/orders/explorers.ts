import type { Network } from '@/contracts/nft'

export const explorers: Record<Network, { name: string; url: string }> = {
  ethereum: { name: 'Etherscan', url: 'https://etherscan.io/tx' },
  polygon: { name: 'Polygonscan', url: 'https://polygonscan.com/tx' },
  solana: { name: 'Solscan', url: 'https://solscan.io/tx' },
}
