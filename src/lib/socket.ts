import { WebSocket as WebSocketTransport } from 'engine.io-client'
import { io, type Socket } from 'socket.io-client'
import type { ClientEvents, ServerEvents } from '@/contracts/events'

class LateBoundWebSocket extends WebSocketTransport {
  override createSocket(uri: string, protocols: string | string[] | undefined) {
    return new globalThis.WebSocket(uri, protocols)
  }
}

export const socket: Socket<ServerEvents, ClientEvents> = io({
  autoConnect: false,
  transports: [LateBoundWebSocket],
})

export function restartSocket() {
  socket.disconnect().connect()
}
