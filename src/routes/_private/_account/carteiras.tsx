import { createFileRoute } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { AccountSkeleton } from '@/features/account/components/account-skeleton'
import { PrimaryWallet } from '@/features/wallets/components/primary-wallet'
import { SecondaryWallet } from '@/features/wallets/components/secondary-wallet'
import { useWallets } from '@/features/wallets/queries'

export const Route = createFileRoute('/_private/_account/carteiras')({
  component: WalletsPage,
})

function WalletsPage() {
  const { data: wallets, isError, refetch } = useWallets()
  if (!wallets) return isError ? <ErrorMessage onRetry={refetch} /> : <AccountSkeleton />

  const primary = wallets.find(({ id }) => id === 'primary')
  const secondary = wallets.find(({ id }) => id === 'secondary')

  return (
    <>
      <PrimaryWallet wallet={primary} />
      <SecondaryWallet primary={primary} wallet={secondary} />
    </>
  )
}
