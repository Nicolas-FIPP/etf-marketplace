import { createFileRoute } from '@tanstack/react-router'
import { ErrorMessage } from '@/components/error-message'
import { AccountSkeleton } from '@/features/account/components/account-skeleton'
import { ProfileForm } from '@/features/account/components/profile-form'
import { useProfile } from '@/features/account/queries'

export const Route = createFileRoute('/_private/_account/perfil')({
  component: ProfilePage,
})

function ProfilePage() {
  const { data: profile, isError, refetch } = useProfile()

  if (profile) return <ProfileForm profile={profile} />
  return isError ? <ErrorMessage onRetry={refetch} /> : <AccountSkeleton />
}
