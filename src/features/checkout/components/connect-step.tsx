import { FormError } from '@/components/form-error'
import { Button } from '@/components/ui/button'
import { DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Checkout } from '@/contracts/order'
import { providerLabels } from '@/features/wallets/labels'
import { useConnectWallet } from '@/features/wallets/mutations'
import { getApiError } from '@/lib/api'
import { shortAddress } from '@/lib/format'

export function ConnectStep({ checkout }: { checkout: Checkout }) {
  const { mutate, isPending, error } = useConnectWallet()
  const { address, provider } = checkout

  return (
    <>
      <DialogTitle>Conectar {providerLabels[provider]}</DialogTitle>
      <DialogDescription>
        A Kurio quer se conectar à carteira {shortAddress(address)}. Esta é uma simulação.
      </DialogDescription>
      <FormError
        message={
          error
            ? (getApiError(error)?.message ?? 'Não foi possível conectar.')
            : undefined
        }
      />
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline-primary"
          disabled={isPending}
          onClick={() => mutate({ address, provider, approved: false })}
        >
          Recusar
        </Button>
        <Button
          disabled={isPending}
          onClick={() => mutate({ address, provider, approved: true })}
        >
          Aprovar conexão
        </Button>
      </div>
    </>
  )
}
