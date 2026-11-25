import { cn } from 'cn'
import { isEmptyObject } from 'es-toolkit'
import { useFormState } from 'react-hook-form'
import { TextField } from '@/components/text-field'
import { TextareaField } from '@/components/textarea-field'
import type { Wallet } from '@/contracts/wallet'
import { CollectorFields } from '@/features/wallets/components/collector-fields'
import { checkout } from './checkout.styles'

interface CollectorSectionProps {
  wallets: Wallet[]
  selectedId?: Wallet['id']
  onSelect: (wallet?: Wallet) => void
}

export function CollectorSection({
  wallets,
  selectedId,
  onSelect,
}: CollectorSectionProps) {
  const { errors } = useFormState()
  const [primary, secondary] = wallets
  const usesOther = selectedId !== primary?.id
  const usesCards = wallets.length > 0 && isEmptyObject(errors)

  return (
    <section className={cn('mt-8 lg:mt-0', usesCards && 'max-lg:hidden')}>
      <h2 className="mb-[18px] text-section">Perfil do colecionador</h2>
      <CollectorFields
        identity={<TextField name="username" label="Nome de usuário" required />}
      />
      {primary && (
        <label className="my-7 flex items-center gap-2 text-[15px] leading-5">
          <input
            type="checkbox"
            checked={usesOther}
            onChange={() => onSelect(usesOther ? primary : secondary)}
            className={checkout.radio()}
          />
          Usar outra carteira?
        </label>
      )}
      <TextareaField name="note" label="Observação do colecionador (opcional)" />
    </section>
  )
}
