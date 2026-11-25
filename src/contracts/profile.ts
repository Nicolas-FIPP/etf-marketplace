import { z } from 'zod'
import { newPasswordSchema, usernameSchema } from './auth'
import { ensSuffixes } from './wallet'

const required = z.string().trim().min(1, 'Preencha este campo.')

export const profileSchema = z.object({
  displayName: required,
  username: usernameSchema,
  email: z.email('Informe um e-mail válido.'),
  ensSuffix: z.enum(ensSuffixes, 'Selecione um sufixo.'),
  ensName: required,
  walletNickname: required,
  avatar: z.string().startsWith('data:image/').nullable(),
})

export const storedProfileSchema = profileSchema.extend({
  ensName: z.string(),
  walletNickname: z.string(),
})

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1, 'Informe sua senha atual.'),
  newPassword: newPasswordSchema,
})

export type Profile = z.infer<typeof profileSchema>
export type PasswordChange = z.infer<typeof passwordChangeSchema>
