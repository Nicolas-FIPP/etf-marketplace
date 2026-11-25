import { delay, HttpResponse, http } from 'msw'
import { unavailable } from './handlers/responses'

export function failingHandler(path: string) {
  return http.all(path, unavailable, { once: true })
}

function processedHandler(path: string, respond: () => Response | Promise<Response>) {
  return http.post(
    path,
    async ({ request }) => {
      await fetch(request.clone())
      return respond()
    },
    { once: true },
  )
}

export function lostResponseHandler(path: string) {
  return processedHandler(path, () => HttpResponse.error())
}

export function timeoutHandler(path: string) {
  return processedHandler(path, async () => {
    await delay('infinite')
    return HttpResponse.error()
  })
}
