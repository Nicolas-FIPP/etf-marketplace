import { useQuery } from '@tanstack/react-query'
import { storedProfileSchema } from '@/contracts/profile'
import { usePrivateKey } from '@/features/auth/queries'
import { api } from '@/lib/api'

export function useProfileKey() {
  return [...usePrivateKey(), 'profile']
}

export function useProfile() {
  return useQuery({
    queryKey: useProfileKey(),
    queryFn: async ({ signal }) => {
      const { data } = await api.get('/profile', { signal })
      return storedProfileSchema.parse(data)
    },
  })
}
