import { HttpStatusCode } from 'axios'
import { HttpResponse, http } from 'msw'
import type { ApiError } from '@/contracts/error'

const error: ApiError = {
  code: 'unavailable',
  message: 'Serviço indisponível. Tente novamente.',
}

export function failingHandler(path: string) {
  return http.all(
    path,
    () => HttpResponse.json(error, { status: HttpStatusCode.ServiceUnavailable }),
    { once: true },
  )
}

export function lostResponseHandler(path: string) {
  return http.post(
    path,
    async ({ request }) => {
      await fetch(request.clone())
      return HttpResponse.error()
    },
    { once: true },
  )
}
