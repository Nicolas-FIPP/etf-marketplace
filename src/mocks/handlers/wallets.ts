import { HttpResponse, http } from 'msw'
import { connectionRequestSchema } from '@/contracts/wallet'
import { findConnection, listWallets, saveConnection } from '../db/wallets'
import { authenticated } from './auth'
import { invalid, noContent, walletRejected } from './responses'

export const walletHandlers = [
  http.get(
    '/api/wallets',
    authenticated(({ user }) => HttpResponse.json(listWallets(user.id))),
  ),

  http.get(
    '/api/wallet-connection',
    authenticated(({ user }) => HttpResponse.json(findConnection(user.id))),
  ),

  http.put(
    '/api/wallet-connection',
    authenticated(async ({ user, request }) => {
      const body = connectionRequestSchema.safeParse(await request.json())
      if (!body.success) return invalid({ address: 'Endereço inválido.' })

      const { approved, ...connection } = body.data
      if (!approved) return walletRejected()

      saveConnection(user.id, connection)
      return noContent()
    }),
  ),

  http.delete(
    '/api/wallet-connection',
    authenticated(({ user }) => {
      saveConnection(user.id, null)
      return noContent()
    }),
  ),
]
