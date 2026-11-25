import { HttpResponse, http } from 'msw'
import { unavailable } from './handlers/responses'

export function failingHandler(path: string) {
  return http.all(path, unavailable, { once: true })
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
