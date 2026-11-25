import { useQuery } from '@tanstack/react-query'
import { connectionSchema, walletsSchema } from '@/contracts/wallet'
import { usePrivateKey } from '@/features/auth/queries'
import { api } from '@/lib/api'

export function useWalletsKey() {
  return [...usePrivateKey(), 'wallets']
}

export function useWallets() {
  return useQuery({
    queryKey: useWalletsKey(),
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/wallets', { signal })
      return walletsSchema.parse(data)
    },
  })
}

export function useConnection() {
  return useQuery({
    queryKey: [...usePrivateKey(), 'connection'],
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/wallet-connection', { signal })
      return connectionSchema.parse(data)
    },
  })
}
