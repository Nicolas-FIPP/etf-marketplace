import { toSocketIo } from '@mswjs/socket.io-binding'
import { type WebSocketHandlerConnection, ws } from 'msw'
import type { ServerEvents } from '@/contracts/events'

const ENGINE_PING = '2'
const PING_INTERVAL = 20_000

const link = ws.link(window.location.origin.replace('http', 'ws'))
const clients = new Set<ReturnType<typeof toSocketIo>['client']>()

function keepAlive({ client }: WebSocketHandlerConnection) {
  const timer = setInterval(() => client.send(ENGINE_PING), PING_INTERVAL)
  client.addEventListener('close', () => clearInterval(timer))
}

export const realtimeHandlers = [
  link.addEventListener('connection', (connection) => {
    const { client } = toSocketIo(connection)
    clients.add(client)
    connection.client.addEventListener('close', () => clients.delete(client))
    keepAlive(connection)
  }),
]

export function broadcast<Name extends keyof ServerEvents>(
  name: Name,
  ...payload: Parameters<ServerEvents[Name]>
) {
  for (const client of clients) client.emit(name, ...payload)
}

export function connectedClients() {
  return clients.size
}

export function disconnectClients() {
  for (const client of link.clients) client.close()
}
