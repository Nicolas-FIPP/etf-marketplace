import type { User } from '@/contracts/auth'
import { findSessionUser } from '../db/users'
import { sessionExpired } from './responses'

interface AuthenticatedContext {
  user: User
  token: string
  request: Request
  params: Record<string, string>
}

type AuthenticatedResolver = (
  context: AuthenticatedContext,
) => Response | Promise<Response>

export function authenticated(resolver: AuthenticatedResolver) {
  return ({ request, params }: { request: Request; params: object }) => {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '') ?? ''
    const user = findSessionUser(token)
    if (!user) return sessionExpired()

    return resolver({ user, token, request, params: params as Record<string, string> })
  }
}
