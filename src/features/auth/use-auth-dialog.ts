import { useNavigate, useSearch } from '@tanstack/react-router'
import type { AuthView } from './auth-view'

export function useAuthDialog() {
  const { auth } = useSearch({ from: '__root__' })
  const navigate = useNavigate()

  function show(view?: AuthView) {
    navigate({
      to: '.',
      search: (current) => ({ ...current, auth: view }),
      hash: true,
      replace: view === undefined,
      resetScroll: false,
    })
  }

  return {
    view: auth,
    open: show,
    close: () => show(),
  }
}
