import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  type Credentials,
  type Session,
  type SignUp,
  sessionSchema,
} from '@/contracts/auth'
import { api } from '@/lib/api'
import { sessionQuery } from './queries'
import { endSession, startSession } from './session-store'

function useStartSession<Input>(path: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: Input) => {
      const { data } = await api.post(path, input)
      return sessionSchema.parse(data)
    },
    onSuccess: ({ token, user }: Session) => {
      queryClient.setQueryData(sessionQuery(token).queryKey, user)
      startSession(token)
    },
  })
}

export function useLogin() {
  return useStartSession<Credentials>('/session')
}

export function useSignUp() {
  return useStartSession<SignUp>('/users')
}

export function useLogout() {
  return useMutation({
    mutationFn: () => api.delete('/session'),
    onSettled: endSession,
  })
}
