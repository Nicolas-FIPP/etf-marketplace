import { useRouter } from '@tanstack/react-router'
import { ErrorMessage } from './error-message'

export function RouteError() {
  const router = useRouter()
  return <ErrorMessage onRetry={() => router.invalidate()} />
}
