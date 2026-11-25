import { z } from 'zod'

export const apiErrorSchema = z.object({
  code: z.enum([
    'not_found',
    'validation',
    'conflict',
    'invalid_credentials',
    'session_expired',
    'out_of_stock',
    'invalid_coupon',
    'expired_coupon',
    'unavailable',
  ]),
  message: z.string(),
  fields: z.record(z.string(), z.string()).optional(),
})

export type ApiError = z.infer<typeof apiErrorSchema>
