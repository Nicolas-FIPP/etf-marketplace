import { formatEth } from '@/lib/format'

interface PriceProps {
  value: string
  className?: string
}

export function Price({ value, className }: PriceProps) {
  return <span className={className}>{formatEth(value)} ETH</span>
}
