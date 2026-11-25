import { cn } from 'cn'

export function Dots({ className }: { className: string }) {
  return (
    <div aria-hidden className={cn('flex *:rounded-full *:bg-primary', className)}>
      <span />
      <span />
      <span />
    </div>
  )
}
