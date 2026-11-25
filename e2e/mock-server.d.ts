import type { MockServer } from '@/mocks/control'

declare global {
  interface Window {
    mockServer: MockServer
  }
}
