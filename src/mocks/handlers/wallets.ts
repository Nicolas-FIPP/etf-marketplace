import { HttpResponse, http } from 'msw'
import { connectionRequestSchema, walletSchema } from '@/contracts/wallet'
import {
  findConnection,
  isAddressTaken,
  listWallets,
  saveConnection,
  saveWallet,
} from '../db/wallets'
import { authenticated } from './auth'
import { conflict, fieldErrors, invalid, noContent, walletRejected } from './responses'

export const walletHandlers = [
  http.get(
    '/api/wallets',
    authenticated(({ user }) => HttpResponse.json(listWallets(user.id))),
  ),

  http.put(
    '/api/wallets/:id',
    authenticated(async ({ user, request, params }) => {
      const body = Object(await request.json())
      const wallet = walletSchema.safeParse({ ...body, id: params.id })
      if (!wallet.success) return invalid(fieldErrors(wallet.error))
      if (isAddressTaken(user.id, wallet.data.address)) {
        return conflict({ address: 'Este endereço pertence a outra conta.' })
      }

      saveWallet(user.id, wallet.data)
      return noContent()
    }),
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
