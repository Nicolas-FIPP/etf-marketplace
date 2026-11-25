import { useMatchRoute } from '@tanstack/react-router'

export function useIsMarket() {
  const matchRoute = useMatchRoute()

  return Boolean(
    matchRoute({ to: '/nfts/$id' }) ||
      matchRoute({ to: '/carrinho' }) ||
      matchRoute({ to: '/pagamento' }),
  )
}
