import { providerLabels } from '@/features/wallets/labels'
import { useDisconnectWallet } from '@/features/wallets/mutations'
import { useConnection } from '@/features/wallets/queries'
import { shortAddress } from '@/lib/format'

export function ConnectedWallet() {
  const { data: connection } = useConnection()
  const { mutate, isPending } = useDisconnectWallet()

  if (!connection) return null

  return (
    <p className="mt-4 flex justify-between gap-2 text-sm text-muted-foreground">
      {providerLabels[connection.provider]} · {shortAddress(connection.address)}
      <button
        type="button"
        disabled={isPending}
        onClick={() => mutate()}
        className="text-highlight"
      >
        Desconectar
      </button>
    </p>
  )
}
