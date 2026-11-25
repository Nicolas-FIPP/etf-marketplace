import { z } from 'zod'

export const authSearchSchema = z.object({
  auth: z.enum(['login', 'signup']).optional().catch(undefined),
})

export type AuthView = NonNullable<z.infer<typeof authSearchSchema>['auth']>
