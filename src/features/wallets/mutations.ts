import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ConnectionRequest } from '@/contracts/wallet'
import { usePrivateKey } from '@/features/auth/queries'
import { api } from '@/lib/api'

function useRefreshConnection() {
  const queryClient = useQueryClient()
  const queryKey = [...usePrivateKey(), 'connection']

  return () => queryClient.invalidateQueries({ queryKey })
}

export function useConnectWallet() {
  return useMutation({
    mutationFn: (request: ConnectionRequest) => api.put('/wallet-connection', request),
    onSettled: useRefreshConnection(),
  })
}

export function useDisconnectWallet() {
  return useMutation({
    mutationFn: () => api.delete('/wallet-connection'),
    onSettled: useRefreshConnection(),
  })
}
