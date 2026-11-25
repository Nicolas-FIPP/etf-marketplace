import { createStore, useStore } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SessionState {
  token: string | null
  expired: boolean
  guestId: string
}

const signedOut = { token: null, expired: false }

export const sessionStore = createStore<SessionState>()(
  persist((): SessionState => ({ ...signedOut, guestId: crypto.randomUUID() }), {
    name: 'kurio-session',
    partialize: ({ token, guestId }) => ({ token, guestId }),
  }),
)

sessionStore.setState({})

export function startSession(token: string) {
  sessionStore.setState({ token, expired: false, guestId: crypto.randomUUID() })
}

export function endSession() {
  sessionStore.setState(signedOut)
}

export function expireSession() {
  sessionStore.setState({ token: null, expired: true })
}

export function useSession() {
  return useStore(sessionStore)
}

export function useSessionState<T>(selector: (state: SessionState) => T) {
  return useStore(sessionStore, selector)
}
