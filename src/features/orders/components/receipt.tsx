import { useNavigate } from '@tanstack/react-router'
import ThankYou from '@/assets/icons/thank-you.svg?react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Order } from '@/contracts/order'
import { networkLabels } from '@/features/catalog/labels'
import { explorers } from '../explorers'
import { receipt } from './receipt.styles'
import { ReceiptItems } from './receipt-items'
import { ReceiptMeta } from './receipt-meta'
import { ReceiptTotals } from './receipt-totals'

export function Receipt({ order }: { order: Order }) {
  const navigate = useNavigate()
  const explorer = explorers[order.network]

  return (
    <Dialog open onOpenChange={() => navigate({ to: '/' })}>
      <DialogContent overlayClassName={receipt.overlay()} className={receipt.content()}>
        <header className="grid h-[156px] content-start justify-items-center gap-4 pt-[22px] text-center">
          <ThankYou />
          <DialogTitle className="text-base leading-4 font-bold text-muted-foreground">
            Seus NFTs agora estão na sua carteira
          </DialogTitle>
        </header>
        <ReceiptMeta order={order} />
        <div className={receipt.body()}>
          <ReceiptItems items={order.items} />
          <ReceiptTotals order={order} />
          <DialogDescription className="my-3 text-center leading-[22px]">
            Transação confirmada na {networkLabels[order.network]}. A propriedade foi
            transferida para sua carteira conectada e registrada na rede.
          </DialogDescription>
          <Button
            asChild
            className="mx-auto mt-5 flex h-12 w-fit px-4 text-base font-bold"
          >
            <a
              href={`${explorer.url}/${order.transaction}`}
              target="_blank"
              rel="noreferrer"
            >
              Ver no {explorer.name}
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
