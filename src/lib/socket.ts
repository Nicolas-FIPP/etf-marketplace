import { io, type Socket } from 'socket.io-client'
import type { ClientEvents, ServerEvents } from '@/contracts/events'

export const socket: Socket<ServerEvents, ClientEvents> = io({
  autoConnect: false,
  transports: ['websocket'],
})

export function restartSocket() {
  socket.disconnect().connect()
}
