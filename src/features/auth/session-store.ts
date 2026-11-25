import { createStore, useStore } from 'zustand'
import { persist } from 'zustand/middleware'

interface SessionState {
  token: string | null
  expired: boolean
}

const signedOut: SessionState = { token: null, expired: false }

export const sessionStore = createStore<SessionState>()(
  persist(() => signedOut, {
    name: 'kurio-session',
    partialize: ({ token }) => ({ token }),
  }),
)

export function startSession(token: string) {
  sessionStore.setState({ token, expired: false })
}

export function endSession() {
  sessionStore.setState(signedOut)
}

export function expireSession() {
  sessionStore.setState({ token: null, expired: true })
}

export function useSessionState<T>(selector: (state: SessionState) => T) {
  return useStore(sessionStore, selector)
}
