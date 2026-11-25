import { io, type Socket } from 'socket.io-client'
import type { ServerEvents } from '@/contracts/events'

export const socket: Socket<ServerEvents> = io({
  transports: ['websocket'],
})
