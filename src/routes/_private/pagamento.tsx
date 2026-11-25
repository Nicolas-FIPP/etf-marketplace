import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { CheckoutPage } from '@/features/checkout/components/checkout-page'

export const Route = createFileRoute('/_private/pagamento')({
  component: PaymentPage,
})

function PaymentPage() {
  return (
    <>
      <PageHeader title="Pagamento com carteira" trail="Pagamento" backTo="/carrinho" />
      <CheckoutPage />
    </>
  )
}
