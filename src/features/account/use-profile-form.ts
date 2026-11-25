import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { Profile } from '@/contracts/profile'
import { applyApiErrors } from '@/features/auth/apply-api-errors'
import { useChangePassword, useSaveProfile } from './mutations'
import { type ProfileFormValues, profileFormSchema } from './profile-form-schema'

const emptyPasswords = { currentPassword: '', newPassword: '', confirmation: '' }

export function useProfileForm(profile: Profile) {
  const saveProfile = useSaveProfile()
  const changePassword = useChangePassword()
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { ...profile, ...emptyPasswords },
  })

  const submit = form.handleSubmit(
    async ({ currentPassword, newPassword, confirmation, ...values }) => {
      try {
        if (newPassword) {
          await changePassword.mutateAsync({ currentPassword, newPassword })
          toast.success('Senha alterada.')
        }
        form.reset({ ...form.getValues(), ...emptyPasswords })
        await saveProfile.mutateAsync(values)
        toast.success('Perfil atualizado.')
      } catch (error) {
        applyApiErrors(error, form.setError)
      }
    },
  )

  return { form, submit }
}
