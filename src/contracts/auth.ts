import { z } from 'zod'

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.email(),
})

export const sessionSchema = z.object({
  token: z.string(),
  user: userSchema,
})

export const credentialsSchema = z.object({
  email: z.email('Informe um e-mail válido.'),
  password: z.string().min(1, 'Informe sua senha.'),
})

export const usernameSchema = z.string().trim().min(3, 'Use pelo menos 3 caracteres.')
export const newPasswordSchema = z.string().min(8, 'Use pelo menos 8 caracteres.')

export const signUpSchema = z.object({
  username: usernameSchema,
  email: z.email('Informe um e-mail válido.'),
  password: newPasswordSchema,
})

export type User = z.infer<typeof userSchema>
export type Session = z.infer<typeof sessionSchema>
export type Credentials = z.infer<typeof credentialsSchema>
export type SignUp = z.infer<typeof signUpSchema>
