import { HttpResponse, http } from 'msw'
import { addFavorite, listFavorites, removeFavorite } from '../db/favorites'
import { authenticated } from './auth'
import { noContent } from './responses'

export const favoriteHandlers = [
  http.get(
    '/api/favorites',
    authenticated(({ user }) => HttpResponse.json(listFavorites(user.id))),
  ),

  http.put(
    '/api/favorites/:nftId',
    authenticated(({ user, params }) => {
      addFavorite(user.id, params.nftId as string)
      return noContent()
    }),
  ),

  http.delete(
    '/api/favorites/:nftId',
    authenticated(({ user, params }) => {
      removeFavorite(user.id, params.nftId as string)
      return noContent()
    }),
  ),
]
