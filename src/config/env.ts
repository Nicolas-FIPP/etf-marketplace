import { z } from 'zod'

const schema = z.object({
  VITE_ENABLE_MOCKS: z.stringbool().default(false),
})

const parsed = schema.parse(import.meta.env)

export const env = {
  mocksEnabled: parsed.VITE_ENABLE_MOCKS,
}
