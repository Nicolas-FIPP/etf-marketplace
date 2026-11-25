import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { getApiError } from '@/lib/api'

const FALLBACK_MESSAGE = 'Não foi possível concluir. Tente novamente.'

export function applyApiErrors<Values extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<Values>,
) {
  const { fields = {}, message = FALLBACK_MESSAGE } = getApiError(error) ?? {}

  setError('root', { message })
  for (const [field, fieldMessage] of Object.entries(fields)) {
    setError(field as Path<Values>, { message: fieldMessage }, { shouldFocus: true })
  }
}
