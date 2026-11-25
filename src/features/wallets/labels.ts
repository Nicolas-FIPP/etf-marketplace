import type { Provider } from '@/contracts/wallet'

export const providerLabels: Record<Provider, string> = {
  walletconnect: 'WalletConnect',
  metamask: 'MetaMask',
  coinbase: 'Coinbase Wallet',
}
