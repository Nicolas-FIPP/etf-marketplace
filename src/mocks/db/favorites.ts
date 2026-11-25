import { union, without } from 'es-toolkit'
import { db } from './store'

export function listFavorites(userId: string) {
  return db.getState().favorites[userId] ?? []
}

function saveFavorites(userId: string, ids: string[]) {
  db.setState(({ favorites }) => ({ favorites: { ...favorites, [userId]: ids } }))
}

export function addFavorite(userId: string, nftId: string) {
  saveFavorites(userId, union(listFavorites(userId), [nftId]))
}

export function removeFavorite(userId: string, nftId: string) {
  saveFavorites(userId, without(listFavorites(userId), nftId))
}
