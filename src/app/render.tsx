import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import { queryClient } from '@/lib/query-client'
import '@/styles/globals.css'
import { router } from './router'

export function renderApp() {
  const container = document.getElementById('root')
  if (!container) throw new Error('Root container not found')

  createRoot(container).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster theme="dark" position="top-center" />
      </QueryClientProvider>
    </StrictMode>,
  )
}
