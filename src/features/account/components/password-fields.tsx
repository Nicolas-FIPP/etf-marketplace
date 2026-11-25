import { SecretField } from '@/components/secret-field'

export function PasswordFields() {
  return (
    <fieldset className="mt-8 grid gap-6 sm:max-w-[417px] lg:gap-[23px] lg:[&_label]:mb-3">
      <legend className="mb-5 text-base leading-4 font-medium">Alterar senha</legend>
      <SecretField
        name="currentPassword"
        label="Senha atual"
        autoComplete="current-password"
      />
      <SecretField name="newPassword" label="Nova senha" autoComplete="new-password" />
      <SecretField
        name="confirmation"
        label="Confirmar nova senha"
        autoComplete="new-password"
      />
    </fieldset>
  )
}
