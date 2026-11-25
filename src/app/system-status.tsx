import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { useSocketStatus } from '@/lib/use-socket-status'

export function SystemStatus() {
  const socketStatus = useSocketStatus()
  const health = useQuery({
    queryKey: ['health'],
    queryFn: () => api.get<{ status: string }>('/health').then(({ data }) => data),
  })

  return (
    <main className="p-8">
      <p>API: {health.data?.status ?? health.status}</p>
      <p>Socket: {socketStatus}</p>
    </main>
  )
}
