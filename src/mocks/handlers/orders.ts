import { HttpStatusCode } from 'axios'
import { isEqual } from 'es-toolkit'
import { HttpResponse, http } from 'msw'
import { newOrderSchema } from '@/contracts/order'
import {
  createOrder,
  findAttempt,
  findOrder,
  listOrders,
  orderExists,
} from '../db/orders'
import { createQuote } from '../db/quotes'
import { findConnection } from '../db/wallets'
import { processPayment } from '../payments'
import { authenticated } from './auth'
import {
  fieldErrors,
  forbidden,
  idempotencyConflict,
  invalid,
  notFound,
  quoteChanged,
  walletDisconnected,
} from './responses'

export const orderHandlers = [
  http.get(
    '/api/orders',
    authenticated(({ user }) => HttpResponse.json(listOrders(user.id))),
  ),

  http.get(
    '/api/orders/:id',
    authenticated(({ user, params }) => {
      const id = params.id as string
      const order = findOrder(user.id, id)
      if (order) return HttpResponse.json(order)

      return orderExists(id) ? forbidden() : notFound('Pedido não encontrado.')
    }),
  ),

  http.post(
    '/api/orders',
    authenticated(async ({ user, request }) => {
      const body = newOrderSchema.safeParse(await request.json())
      if (!body.success) return invalid(fieldErrors(body.error))

      const key = request.headers.get('Idempotency-Key')
      if (!key) return invalid({ idempotencyKey: 'Informe a chave de idempotência.' })

      const attempt = findAttempt(user.id, key)
      if (attempt && !isEqual(attempt.request, body.data)) return idempotencyConflict()
      if (attempt) return HttpResponse.json(findOrder(user.id, attempt.id))

      const { address, provider } = body.data
      const connection = findConnection(user.id)
      if (!isEqual(connection, { address, provider })) return walletDisconnected()

      const quote = createQuote(user.id, body.data.network)
      if (!quote.available || quote.id !== body.data.quoteId) return quoteChanged()

      const order = createOrder(user.id, key, body.data)
      processPayment(order.id)
      return HttpResponse.json(order, { status: HttpStatusCode.Created })
    }),
  ),
]
