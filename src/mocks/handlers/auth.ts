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

export function findGuest(request: Request) {
  return `guest:${request.headers.get('X-Guest-Id')}`
}

interface OwnedContext {
  owner: string
  request: Request
  params: Record<string, string>
}

export function owned(resolver: (context: OwnedContext) => Response | Promise<Response>) {
  return (info: { request: Request; params: object }) => {
    const { request } = info
    if (request.headers.has('Authorization')) {
      return authenticated(({ user, ...context }) =>
        resolver({ ...context, owner: user.id }),
      )(info)
    }
    return resolver({
      request,
      params: info.params as Record<string, string>,
      owner: findGuest(request),
    })
  }
}

export function authenticated(resolver: AuthenticatedResolver) {
  return ({ request, params }: { request: Request; params: object }) => {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '') ?? ''
    const user = findSessionUser(token)
    if (!user) return sessionExpired()

    return resolver({ user, token, request, params: params as Record<string, string> })
  }
}
