import { cn } from 'cn'
import type { ReactNode } from 'react'
import { SelectField } from '@/components/select-field'
import { TextField } from '@/components/text-field'
import { networkLabels } from '@/features/catalog/labels'
import { providerLabels } from '../labels'
import { EnsField } from './ens-field'

interface CollectorFieldsProps {
  identity: ReactNode
  ensName?: ReactNode
  className?: string
}

export function CollectorFields({ identity, ensName, className }: CollectorFieldsProps) {
  return (
    <div className={cn('grid gap-x-6 gap-y-[19px] sm:grid-cols-2', className)}>
      <TextField name="displayName" label="Nome de exibição" required />
      {identity}
      <SelectField
        name="network"
        label="Rede"
        placeholder="Selecione uma rede"
        options={networkLabels}
      />
      <TextField name="profileName" label="Nome do perfil" required />
      <TextField
        name="address"
        label="Endereço da carteira"
        placeholder="Endereço 0x da carteira"
        required
      />
      <TextField
        name="secondaryAddress"
        label="ENS ou carteira secundária"
        placeholder="ENS ou carteira secundária (opcional)"
        hideLabel
      />
      <SelectField
        name="provider"
        label="Tipo de carteira"
        placeholder="Selecione uma carteira"
        options={providerLabels}
      />
      <TextField name="referralCode" label="Código de indicação" required />
      <TextField name="email" label="E-mail" type="email" required />
      <EnsField>{ensName}</EnsField>
    </div>
  )
}
