import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { PasswordChange, Profile } from '@/contracts/profile'
import { usePrivateKey } from '@/features/auth/queries'
import { api } from '@/lib/api'
import { useProfileKey } from './queries'

export function useSaveProfile() {
  const queryClient = useQueryClient()
  const sessionKey = usePrivateKey()
  const profileKey = useProfileKey()

  return useMutation({
    mutationFn: (profile: Profile) => api.put('/profile', profile),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sessionKey, exact: true })
      queryClient.invalidateQueries({ queryKey: profileKey })
    },
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (change: PasswordChange) => api.put('/profile/password', change),
  })
}
