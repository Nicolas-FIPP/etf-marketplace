import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { nftFiltersSchema } from '@/contracts/nft'
import { Catalog } from '@/features/catalog/components/catalog'
import { Hero } from '@/features/home/hero'
import { Journal } from '@/features/home/journal'
import { Promos } from '@/features/home/promos'

export const Route = createFileRoute('/')({
  validateSearch: nftFiltersSchema,
  search: {
    middlewares: [stripSearchParams({ tab: 'all', sort: 'recent', page: 1 })],
  },
  component: HomePage,
})

function HomePage() {
  return (
    <div className="space-y-6 lg:space-y-24">
      <Hero />
      <Catalog />
      <Promos />
      <Journal />
    </div>
  )
}
