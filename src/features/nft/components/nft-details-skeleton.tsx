import { Skeleton } from '@/components/ui/skeleton'

export function NftDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Carregando NFT"
      className="grid gap-8 pt-8 lg:h-[508px] lg:grid-cols-[573px_1fr] lg:pt-[60px]"
    >
      <Skeleton className="h-[390px] lg:h-full" />
      <div className="space-y-4">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-24" />
        <Skeleton className="h-12" />
      </div>
    </div>
  )
}
