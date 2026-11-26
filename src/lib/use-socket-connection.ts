import { useEffect } from 'react'
import { networkReady } from './network-ready'
import { socket } from './socket'

export function useSocketConnection() {
  useEffect(() => {
    let active = true
    networkReady.then(() => active && socket.connect())
    return () => {
      active = false
      socket.disconnect()
    }
  }, [])
}
