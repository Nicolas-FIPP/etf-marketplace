import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { clearDraft } from '@/features/checkout/draft-store'
import { restartSocket } from '@/lib/socket'
import { privateKeys } from './queries'
import { sessionStore } from './session-store'
import { useAuthDialog } from './use-auth-dialog'

export function useSessionLifecycle() {
  const queryClient = useQueryClient()
  const { open } = useAuthDialog()

  useEffect(
    () =>
      sessionStore.subscribe(({ token, expired }, previous) => {
        if (token !== previous.token) restartSocket()
        if (token || !previous.token) return

        queryClient.cancelQueries({ queryKey: privateKeys.all })
        queryClient.removeQueries({ queryKey: privateKeys.all })
        if (!expired) return clearDraft()

        toast.warning('Sua sessão expirou. Entre novamente para continuar.')
        open('login')
      }),
    [queryClient, open],
  )
}
