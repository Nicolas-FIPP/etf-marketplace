import { z } from 'zod'
import { networks } from './nft'

export const providers = ['walletconnect', 'metamask', 'coinbase'] as const
export const ensSuffixes = ['.eth', '.xyz'] as const

const required = z.string().trim().min(1, 'Preencha este campo.')

export const addressSchema = z
  .string()
  .regex(/^0x[\da-fA-F]{40}$/, 'Informe um endereço 0x com 40 caracteres.')

export const collectorSchema = z.object({
  displayName: required,
  network: z.enum(networks, 'Selecione uma rede.'),
  profileName: required,
  address: addressSchema,
  secondaryAddress: z.string().trim(),
  provider: z.enum(providers, 'Selecione uma carteira.'),
  referralCode: required,
  email: z.email('Informe um e-mail válido.'),
  ensSuffix: z.enum(ensSuffixes, 'Selecione um sufixo.'),
})

export const walletSchema = collectorSchema.extend({
  id: z.enum(['primary', 'secondary']),
  nickname: required,
  ensName: required,
})

export const walletsSchema = z.array(walletSchema)

export const connectionRequestSchema = z.object({
  address: addressSchema,
  provider: z.enum(providers),
  approved: z.boolean(),
})

export const connectionSchema = connectionRequestSchema
  .omit({ approved: true })
  .nullable()

export type Provider = (typeof providers)[number]
export type Wallet = z.infer<typeof walletSchema>
export type ConnectionRequest = z.infer<typeof connectionRequestSchema>
export type Connection = z.infer<typeof connectionSchema>
