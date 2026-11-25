import { toSocketIo } from '@mswjs/socket.io-binding'
import { type WebSocketHandlerConnection, ws } from 'msw'

const ENGINE_PING = '2'
const PING_INTERVAL = 20_000

const link = ws.link(window.location.origin.replace('http', 'ws'))

function keepAlive({ client }: WebSocketHandlerConnection) {
  const timer = setInterval(() => client.send(ENGINE_PING), PING_INTERVAL)
  client.addEventListener('close', () => clearInterval(timer))
}

export const realtimeHandlers = [
  link.addEventListener('connection', (connection) => {
    toSocketIo(connection)
    keepAlive(connection)
  }),
]

export function disconnectClients() {
  for (const client of link.clients) client.close()
}
