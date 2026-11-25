import { isEqual } from 'es-toolkit'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import type { Quote } from '@/contracts/cart'
import type { Checkout } from '@/contracts/order'
import { useConnection } from '@/features/wallets/queries'
import { ConnectStep } from './connect-step'
import { ReviewStep } from './review-step'

interface CheckoutDialogProps {
  checkout: Checkout
  quote: Quote
  updating: boolean
  onClose: () => void
}

export function CheckoutDialog({ onClose, ...review }: CheckoutDialogProps) {
  const { address, provider } = review.checkout
  const { data: connection } = useConnection()
  const connected = isEqual(connection, { address, provider })

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="bg-card">
        {connected ? (
          <ReviewStep {...review} />
        ) : (
          <ConnectStep checkout={review.checkout} />
        )}
      </DialogContent>
    </Dialog>
  )
}
