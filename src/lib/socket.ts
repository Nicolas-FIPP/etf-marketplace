import { io, type Socket } from 'socket.io-client'
import type { ClientEvents, ServerEvents } from '@/contracts/events'

export const socket: Socket<ServerEvents, ClientEvents> = io({
  transports: ['websocket'],
})

export function restartSocket() {
  socket.disconnect().connect()
}
