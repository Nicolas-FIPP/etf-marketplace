import { z } from 'zod'
import { passwordChangeSchema, profileSchema } from '@/contracts/profile'

const passwordFields = passwordChangeSchema
  .extend({ confirmation: z.string() })
  .refine(({ newPassword, confirmation }) => newPassword === confirmation, {
    path: ['confirmation'],
    message: 'As senhas não coincidem.',
  })

export const profileFormSchema = profileSchema
  .extend({
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmation: z.string(),
  })
  .superRefine((values, context) => {
    const changesPassword =
      values.currentPassword || values.newPassword || values.confirmation
    if (!changesPassword) return

    const { error } = passwordFields.safeParse(values)
    for (const { path, message } of error?.issues ?? []) {
      context.addIssue({ code: 'custom', path, message })
    }
  })

export type ProfileFormValues = z.infer<typeof profileFormSchema>
