import { queryOptions, useQuery } from '@tanstack/react-query'
import { userSchema } from '@/contracts/auth'
import { api } from '@/lib/api'
import { useSessionState } from './session-store'

export const privateKeys = {
  all: ['private'] as const,
  session: (token: string | null) => [...privateKeys.all, 'session', token] as const,
  user: (userId?: string) => [...privateKeys.all, 'user', userId] as const,
}

export function sessionQuery(token: string | null) {
  return queryOptions({
    queryKey: privateKeys.session(token),
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/session', { signal })
      return userSchema.parse(data)
    },
    enabled: token !== null,
  })
}

export function useUser() {
  const token = useSessionState((state) => state.token)
  return useQuery(sessionQuery(token)).data
}

export function usePrivateKey() {
  const token = useSessionState((state) => state.token)
  return privateKeys.session(token)
}
