import { createFileRoute } from '@tanstack/react-router'
import { FavoritesList } from '@/features/favorites/favorites-list'

export const Route = createFileRoute('/_private/_account/favoritos')({
  component: FavoritesPage,
})

function FavoritesPage() {
  return (
    <>
      <h1 className="text-section">Lista de interesse</h1>
      <FavoritesList />
    </>
  )
}
