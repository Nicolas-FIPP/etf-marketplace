import axios, { isAxiosError } from 'axios'
import { apiErrorSchema } from '@/contracts/error'
import { expireSession, sessionStore } from '@/features/auth/session-store'
import { networkReady } from './network-ready'

export const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
  paramsSerializer: { indexes: null },
})

function bearer() {
  const { token } = sessionStore.getState()
  return token && `Bearer ${token}`
}

export function getApiError(error: unknown) {
  const body = isAxiosError(error) ? error.response?.data : undefined
  return apiErrorSchema.safeParse(body).data
}

api.interceptors.request.use(async (config) => {
  await networkReady
  const authorization = bearer()
  if (authorization) config.headers.set('Authorization', authorization)
  config.headers.set('X-Guest-Id', sessionStore.getState().guestId)
  return config
})

api.interceptors.response.use(undefined, (error) => {
  const sentBy = isAxiosError(error) && error.config?.headers.get('Authorization')
  const isCurrentSession = sentBy === bearer()

  if (isCurrentSession && getApiError(error)?.code === 'session_expired') {
    expireSession()
  }
  return Promise.reject(error)
})
