import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { FormError } from '@/components/form-error'
import { TextField } from '@/components/text-field'
import { Button } from '@/components/ui/button'
import { type Wallet, walletSchema } from '@/contracts/wallet'
import { applyApiErrors } from '@/features/auth/apply-api-errors'
import { useSaveWallet } from '../mutations'
import { CollectorFields } from './collector-fields'
import { EnsNameField } from './ens-field'

const emptyWallet = {
  displayName: '',
  nickname: '',
  profileName: '',
  address: '',
  secondaryAddress: '',
  referralCode: '',
  email: '',
  ensSuffix: '.eth',
  ensName: '',
} as const

interface WalletFormProps {
  id: Wallet['id']
  wallet?: Wallet
}

export function WalletForm({ id, wallet }: WalletFormProps) {
  const saveWallet = useSaveWallet()
  const form = useForm<Wallet>({
    resolver: zodResolver(walletSchema),
    defaultValues: { ...emptyWallet, ...wallet, id },
  })
  const { errors } = form.formState

  const submit = form.handleSubmit((values) =>
    saveWallet.mutateAsync(values).then(
      () => toast.success('Carteira salva.'),
      (error) => applyApiErrors(error, form.setError),
    ),
  )

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={submit} className="mt-10">
        <CollectorFields
          className="gap-x-7 lg:gap-y-[30px] lg:[&_label]:mb-[3px]"
          identity={<TextField name="nickname" label="Apelido da carteira" required />}
          ensName={<EnsNameField />}
        />
        <FormError message={errors.root?.message} />
        <Button
          type="submit"
          disabled={saveWallet.isPending}
          className="mt-8 h-10 w-[131px] rounded-sm font-bold"
        >
          Salvar carteira
        </Button>
      </form>
    </FormProvider>
  )
}
