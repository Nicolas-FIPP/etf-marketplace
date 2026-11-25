import { toSocketIo } from '@mswjs/socket.io-binding'
import { type WebSocketHandlerConnection, ws } from 'msw'
import type { ServerEvents } from '@/contracts/events'
import { findSessionUser } from '../db/users'

type Client = ReturnType<typeof toSocketIo>['client']

const ENGINE_PING = '2'
const PING_INTERVAL = 20_000

const link = ws.link(window.location.origin.replace('http', 'ws'))
const clients = new Map<Client, string | undefined>()

function keepAlive({ client }: WebSocketHandlerConnection) {
  const timer = setInterval(() => client.send(ENGINE_PING), PING_INTERVAL)
  client.addEventListener('close', () => clearInterval(timer))
}

export const realtimeHandlers = [
  link.addEventListener('connection', (connection) => {
    const { client } = toSocketIo(connection)
    clients.set(client, undefined)
    client.on('session.start', (_event, token: string) => {
      clients.set(client, findSessionUser(token)?.id)
    })
    connection.client.addEventListener('close', () => clients.delete(client))
    keepAlive(connection)
  }),
]

export function broadcast<Name extends keyof ServerEvents>(
  name: Name,
  ...payload: Parameters<ServerEvents[Name]>
) {
  for (const client of clients.keys()) client.emit(name, ...payload)
}

export function sendToUser<Name extends keyof ServerEvents>(
  userId: string,
  name: Name,
  ...payload: Parameters<ServerEvents[Name]>
) {
  for (const [client, owner] of clients) {
    if (owner === userId) client.emit(name, ...payload)
  }
}

export function connectedClients() {
  return clients.size
}

export function disconnectClients() {
  for (const client of link.clients) client.close()
}
