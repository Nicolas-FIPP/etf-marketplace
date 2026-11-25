import { createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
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
