import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { SignInRequired } from '@/features/auth/components/sign-in-required'
import { sessionStore, useSessionState } from '@/features/auth/session-store'

export const Route = createFileRoute('/_private')({
  beforeLoad: ({ location, search }) => {
    if (sessionStore.getState().token || search.auth) return
    throw redirect({ to: location.pathname, search: { auth: 'login' }, replace: true })
  },
  component: PrivateLayout,
})

function PrivateLayout() {
  const signedIn = useSessionState(({ token }) => token !== null)
  return signedIn ? <Outlet /> : <SignInRequired />
}
