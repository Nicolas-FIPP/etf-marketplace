import { HttpStatusCode } from 'axios'
import { mapValues } from 'es-toolkit'
import { HttpResponse } from 'msw'
import { z } from 'zod'
import type { ApiError } from '@/contracts/error'

function respond(status: HttpStatusCode, error: ApiError) {
  return HttpResponse.json(error, { status })
}

export function fieldErrors(error: z.ZodError) {
  const { fieldErrors } = z.flattenError(error)
  return mapValues(fieldErrors as Record<string, string[]>, ([message = '']) => message)
}

export function noContent() {
  return new HttpResponse(null, { status: HttpStatusCode.NoContent })
}

export function unavailable() {
  return respond(HttpStatusCode.ServiceUnavailable, {
    code: 'unavailable',
    message: 'Serviço indisponível. Tente novamente.',
  })
}

export function notFound(message: string) {
  return respond(HttpStatusCode.NotFound, { code: 'not_found', message })
}

export function forbidden() {
  return respond(HttpStatusCode.Forbidden, {
    code: 'forbidden',
    message: 'Você não tem permissão para acessar este recurso.',
  })
}

export function conflict(fields: Record<string, string>) {
  return respond(HttpStatusCode.Conflict, {
    code: 'conflict',
    message: 'Revise os campos destacados.',
    fields,
  })
}

export function invalid(fields: Record<string, string>) {
  return respond(HttpStatusCode.UnprocessableEntity, {
    code: 'validation',
    message: 'Revise os campos destacados.',
    fields,
  })
}

export function outOfStock(available: number) {
  return respond(HttpStatusCode.Conflict, {
    code: 'out_of_stock',
    message:
      available > 0 ? `Estoque insuficiente. Limite: ${available}.` : 'Edição esgotada.',
  })
}

export function quoteChanged() {
  return respond(HttpStatusCode.Conflict, {
    code: 'quote_changed',
    message: 'A cotação mudou. Revise os valores antes de confirmar.',
  })
}

export function idempotencyConflict() {
  return respond(HttpStatusCode.Conflict, {
    code: 'idempotency_conflict',
    message: 'Já existe um pedido diferente para esta tentativa.',
  })
}

export function walletRejected() {
  return respond(HttpStatusCode.Forbidden, {
    code: 'wallet_rejected',
    message: 'A conexão foi recusada pela carteira.',
  })
}

export function walletDisconnected() {
  return respond(HttpStatusCode.Conflict, {
    code: 'wallet_disconnected',
    message: 'Conecte a carteira antes de confirmar.',
  })
}

export function invalidCoupon() {
  return respond(HttpStatusCode.UnprocessableEntity, {
    code: 'invalid_coupon',
    message: 'Código promocional inválido.',
  })
}

export function expiredCoupon() {
  return respond(HttpStatusCode.UnprocessableEntity, {
    code: 'expired_coupon',
    message: 'Este código promocional expirou.',
  })
}

export function invalidCredentials() {
  return respond(HttpStatusCode.Unauthorized, {
    code: 'invalid_credentials',
    message: 'E-mail ou senha incorretos.',
  })
}

export function sessionExpired() {
  return respond(HttpStatusCode.Unauthorized, {
    code: 'session_expired',
    message: 'Sua sessão expirou. Entre novamente.',
  })
}
