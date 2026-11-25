import { Skeleton } from '@/components/ui/skeleton'

export function QuoteSkeleton() {
  return (
    <Skeleton
      role="status"
      aria-label="Carregando resumo"
      className="mt-3 h-32 lg:mt-6 lg:h-[152px]"
    />
  )
}
