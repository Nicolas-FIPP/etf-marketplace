import { cn } from 'cn'
import { useState } from 'react'
import { formatEth } from '@/lib/format'

interface PriceProps {
  value: string
  className?: string
}

export function Price({ value, className }: PriceProps) {
  const [initial] = useState(value)

  return (
    <span key={value} className={cn(className, value !== initial && 'animate-flash')}>
      {formatEth(value)} ETH
    </span>
  )
}
