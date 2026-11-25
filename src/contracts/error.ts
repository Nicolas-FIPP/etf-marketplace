import { z } from 'zod'

export const apiErrorSchema = z.object({
  code: z.enum([
    'not_found',
    'forbidden',
    'validation',
    'conflict',
    'invalid_credentials',
    'session_expired',
    'out_of_stock',
    'quote_changed',
    'idempotency_conflict',
    'wallet_rejected',
    'wallet_disconnected',
    'invalid_coupon',
    'expired_coupon',
    'unavailable',
  ]),
  message: z.string(),
  fields: z.record(z.string(), z.string()).optional(),
})

export type ApiError = z.infer<typeof apiErrorSchema>
