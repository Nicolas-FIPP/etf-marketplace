interface PriceProps {
  value: string
  className?: string
}

export function Price({ value, className }: PriceProps) {
  return <span className={className}>{value} ETH</span>
}
