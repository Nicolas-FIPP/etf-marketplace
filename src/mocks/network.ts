import { delay, HttpResponse, http } from 'msw'
import { z } from 'zod'
import { db } from './db/store'
import { unavailable } from './handlers/responses'

export const networkSchema = z.enum([
  'normal',
  'slow',
  'variable',
  'timeout',
  'offline',
  'unavailable',
])

export type NetworkCondition = z.infer<typeof networkSchema>

const SLOW = 2_000
const variableLatency = [1_500, 100, 700]
let requests = 0

const conditions: Record<NetworkCondition, () => Promise<Response | undefined>> = {
  normal: async () => undefined,
  slow: async () => {
    await delay(SLOW)
    return undefined
  },
  variable: async () => {
    await delay(variableLatency[requests++ % variableLatency.length])
    return undefined
  },
  timeout: async () => {
    await delay('infinite')
    return undefined
  },
  offline: async () => HttpResponse.error(),
  unavailable: async () => unavailable(),
}

export const networkHandlers = [
  http.all('/api/*', () => conditions[db.getState().network]()),
]

export function setNetwork(network: NetworkCondition) {
  requests = 0
  db.setState({ network })
}

export function applyScenarioFromUrl() {
  const scenario = new URLSearchParams(window.location.search).get('scenario')
  const network = networkSchema.safeParse(scenario)
  if (network.success) setNetwork(network.data)
}
