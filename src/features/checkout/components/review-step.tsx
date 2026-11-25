import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { FormError } from '@/components/form-error'
import { Button } from '@/components/ui/button'
import { DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Quote } from '@/contracts/cart'
import type { Checkout } from '@/contracts/order'
import { QuoteTotals } from '@/features/cart/components/quote-totals'
import { networkLabels } from '@/features/catalog/labels'
import { providerLabels } from '@/features/wallets/labels'
import { getApiError } from '@/lib/api'
import { shortAddress } from '@/lib/format'
import { clearDraft } from '../draft-store'
import { usePlaceOrder } from '../mutations'

interface ReviewStepProps {
  checkout: Checkout
  quote: Quote
  updating: boolean
}

export function ReviewStep({ checkout, quote, updating }: ReviewStepProps) {
  const [reviewed, setReviewed] = useState(quote)
  const { mutate, isPending, error } = usePlaceOrder()
  const navigate = useNavigate()
  const outdated = reviewed.id !== quote.id

  function placeOrder() {
    mutate(
      { checkout, quote: reviewed },
      {
        onSuccess: ({ id }) => {
          clearDraft()
          navigate({ to: '/pedidos/$id', params: { id }, replace: true })
        },
      },
    )
  }

  return (
    <>
      <DialogTitle>Revise sua compra</DialogTitle>
      <DialogDescription>
        {checkout.displayName} · {providerLabels[checkout.provider]}{' '}
        {shortAddress(checkout.address)} · Rede {networkLabels[checkout.network]}
      </DialogDescription>
      <QuoteTotals quote={quote} updating={updating} />
      <FormError message={outdated ? QUOTE_CHANGED : errorMessage(error)} />
      {outdated ? (
        <Button
          disabled={updating || !quote.available}
          onClick={() => setReviewed(quote)}
        >
          {quote.available ? 'Aceitar nova cotação' : 'Item indisponível no carrinho'}
        </Button>
      ) : (
        <Button disabled={isPending || updating} onClick={placeOrder}>
          {isPending ? 'Enviando pedido...' : 'Assinar e enviar'}
        </Button>
      )}
    </>
  )
}

const QUOTE_CHANGED = 'A cotação mudou. Revise os novos valores antes de confirmar.'

function errorMessage(error: Error | null) {
  if (!error) return undefined
  return (
    getApiError(error)?.message ??
    'Sem resposta do servidor. Tente de novo: sua compra não será duplicada.'
  )
}
