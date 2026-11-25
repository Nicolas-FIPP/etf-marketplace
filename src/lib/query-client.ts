import { QueryClient } from '@tanstack/react-query'
import { HttpStatusCode, isAxiosError } from 'axios'

const MAX_RETRIES = 2

function shouldRetry(failures: number, error: Error) {
  const status = isAxiosError(error) ? error.response?.status : undefined
  const isClientError =
    status !== undefined && status < HttpStatusCode.InternalServerError
  return !isClientError && failures < MAX_RETRIES
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: shouldRetry },
  },
})
