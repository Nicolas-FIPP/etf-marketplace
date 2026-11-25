import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'
import { SystemStatus } from './system-status'

const queryClient = new QueryClient()

export function renderApp() {
  const container = document.getElementById('root')
  if (!container) throw new Error('Root container not found')

  createRoot(container).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <SystemStatus />
      </QueryClientProvider>
    </StrictMode>,
  )
}
