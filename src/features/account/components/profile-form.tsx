import { FormProvider } from 'react-hook-form'
import { FormError } from '@/components/form-error'
import { TextField } from '@/components/text-field'
import { Button } from '@/components/ui/button'
import type { Profile } from '@/contracts/profile'
import { EnsField, EnsNameField } from '@/features/wallets/components/ens-field'
import { useProfileForm } from '../use-profile-form'
import { AvatarField } from './avatar-field'
import { PasswordFields } from './password-fields'

export function ProfileForm({ profile }: { profile: Profile }) {
  const { form, submit } = useProfileForm(profile)
  const { errors, isSubmitting } = form.formState

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={submit}>
        <h1 className="text-base leading-4 font-medium">Perfil do colecionador</h1>
        <div className="mt-[38px] grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:gap-y-[30px] lg:[&_label]:mb-[17px]">
          <TextField name="displayName" label="Nome de exibição" required />
          <TextField name="username" label="Nome de usuário" required />
          <TextField name="email" label="E-mail" type="email" required />
          <EnsField>
            <EnsNameField />
          </EnsField>
          <TextField name="walletNickname" label="Apelido da carteira" required />
          <AvatarField />
        </div>
        <PasswordFields />
        <FormError message={errors.root?.message} />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 h-10 w-[131px] rounded-sm font-bold"
        >
          Salvar
        </Button>
      </form>
    </FormProvider>
  )
}
