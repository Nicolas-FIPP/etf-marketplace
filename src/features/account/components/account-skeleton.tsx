import { Skeleton } from '@/components/ui/skeleton'

export function AccountSkeleton() {
  return (
    <div role="status" aria-label="Carregando conta" className="space-y-10">
      <Skeleton className="h-4 w-52" />
      <Skeleton className="h-[640px]" />
    </div>
  )
}
