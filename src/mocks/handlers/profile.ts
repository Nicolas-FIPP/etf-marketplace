import { isEmptyObject } from 'es-toolkit'
import { HttpResponse, http } from 'msw'
import { passwordChangeSchema, profileSchema } from '@/contracts/profile'
import { findProfile, saveProfile } from '../db/profiles'
import { changePassword, findConflicts } from '../db/users'
import { authenticated } from './auth'
import { conflict, fieldErrors, invalid, noContent } from './responses'

export const profileHandlers = [
  http.get(
    '/api/profile',
    authenticated(({ user }) => HttpResponse.json(findProfile(user))),
  ),

  http.put(
    '/api/profile',
    authenticated(async ({ user, request }) => {
      const profile = profileSchema.safeParse(await request.json())
      if (!profile.success) return invalid(fieldErrors(profile.error))

      const conflicts = findConflicts(profile.data, user.id)
      if (!isEmptyObject(conflicts)) return conflict(conflicts)

      saveProfile(user.id, profile.data)
      return noContent()
    }),
  ),

  http.put(
    '/api/profile/password',
    authenticated(async ({ user, request }) => {
      const change = passwordChangeSchema.safeParse(await request.json())
      if (!change.success) return invalid(fieldErrors(change.error))

      const changed = await changePassword(user.id, change.data)
      return changed
        ? noContent()
        : invalid({ currentPassword: 'Senha atual incorreta.' })
    }),
  ),
]
