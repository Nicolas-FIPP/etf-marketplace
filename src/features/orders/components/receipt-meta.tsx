import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { capitalize } from 'es-toolkit'
import { Price } from '@/components/price'
import type { Order } from '@/contracts/order'
import { providerLabels } from '@/features/wallets/labels'
import { shortAddress } from '@/lib/format'
import { receipt } from './receipt.styles'

function formatDate(date: string) {
  const [day = '', month = '', year = ''] = format(date, 'd MMM yyyy', {
    locale: ptBR,
  }).split(' ')
  return `${day} ${capitalize(month)}, ${year}`
}

export function ReceiptMeta({ order }: { order: Order }) {
  return (
    <dl className={receipt.meta()}>
      <Meta label="ID da transação">{shortAddress(order.transaction)}</Meta>
      <Meta label="Data">{formatDate(order.createdAt)}</Meta>
      <Meta label="Total">
        <Price value={order.total} />
      </Meta>
      <Meta label="Carteira">{providerLabels[order.provider]}</Meta>
    </dl>
  )
}

interface MetaProps {
  label: string
  children: React.ReactNode
}

function Meta({ label, children }: MetaProps) {
  return (
    <div className="my-1 text-sm">
      <dt className="leading-4 font-medium">{label}</dt>
      <dd className="text-[15px] leading-5">{children}</dd>
    </div>
  )
}
