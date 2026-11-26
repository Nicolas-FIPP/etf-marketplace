import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Price } from '@/components/price'
import type { Quote } from '@/contracts/cart'
import { formatEth } from '@/lib/format'

interface QuoteTotalsProps {
  quote: Quote
  updating: boolean
}

export function QuoteTotals({ quote, updating }: QuoteTotalsProps) {
  return (
    <dl
      aria-busy={updating}
      className="mt-3 space-y-3 aria-busy:opacity-60 lg:mt-6 [&_dd]:text-right"
    >
      <Line label="Subtotal">
        <Price value={quote.subtotal} className="lg:text-lg lg:leading-5" />
      </Line>
      <Line label="Desconto do lançamento">(-) {formatEth(quote.discount)}</Line>
      <Line label="Taxa de rede">
        <Price value={quote.networkFee} className="lg:text-lg lg:leading-5" />
        <small className="block text-caption text-highlight lg:mt-3">Taxa estimada</small>
      </Line>
      <Line label="Total" className="leading-4 font-bold lg:pt-3">
        <Price value={quote.total} className="text-lg leading-4 text-highlight" />
      </Line>
    </dl>
  )
}

interface LineProps {
  label: string
  className?: string
  children: ReactNode
}

function Line({ label, className, children }: LineProps) {
  return (
    <div className={cn('flex justify-between gap-3 text-[15px] leading-5', className)}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
