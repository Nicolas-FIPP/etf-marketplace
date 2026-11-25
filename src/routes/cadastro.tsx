import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/cadastro')({
  beforeLoad: () => {
    throw redirect({ to: '/', search: { auth: 'signup' }, replace: true })
  },
})
