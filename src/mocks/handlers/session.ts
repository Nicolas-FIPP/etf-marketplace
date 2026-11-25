import { HttpStatusCode } from 'axios'
import { mapValues } from 'es-toolkit'
import { HttpResponse, http } from 'msw'
import { z } from 'zod'
import { credentialsSchema, signUpSchema, type User } from '@/contracts/auth'
import { mergeCarts } from '../db/carts'
import {
  authenticate,
  closeSession,
  createUser,
  findConflicts,
  openSession,
} from '../db/users'
import { authenticated, findGuest } from './auth'
import { conflict, invalid, invalidCredentials, noContent } from './responses'

function fieldErrors(error: z.ZodError) {
  const { fieldErrors } = z.flattenError(error)
  return mapValues(fieldErrors as Record<string, string[]>, ([message = '']) => message)
}

function signIn(request: Request, user: User) {
  mergeCarts(findGuest(request), user.id)
  return openSession(user)
}

export const sessionHandlers = [
  http.post('/api/users', async ({ request }) => {
    const signUp = signUpSchema.safeParse(await request.json())
    if (!signUp.success) return invalid(fieldErrors(signUp.error))

    const conflicts = findConflicts(signUp.data)
    if (Object.keys(conflicts).length > 0) return conflict(conflicts)

    const user = await createUser(signUp.data)
    return HttpResponse.json(signIn(request, user), { status: HttpStatusCode.Created })
  }),

  http.post('/api/session', async ({ request }) => {
    const credentials = credentialsSchema.safeParse(await request.json())
    if (!credentials.success) return invalid(fieldErrors(credentials.error))

    const user = await authenticate(credentials.data)
    return user ? HttpResponse.json(signIn(request, user)) : invalidCredentials()
  }),

  http.get(
    '/api/session',
    authenticated(({ user }) => HttpResponse.json(user)),
  ),

  http.delete(
    '/api/session',
    authenticated(({ token }) => {
      closeSession(token)
      return noContent()
    }),
  ),
]
