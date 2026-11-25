import { createRouter } from '@tanstack/react-router'
import { RouteError } from '@/components/route-error'
import { routeTree } from '@/routeTree.gen'

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultErrorComponent: RouteError,
  defaultPreload: 'intent',
  defaultHashScrollIntoView: { behavior: 'smooth' },
  defaultViewTransition: {
    types: ({ fromLocation, pathChanged }) =>
      fromLocation && pathChanged ? ['page'] : false,
  },
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
