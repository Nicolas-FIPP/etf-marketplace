import { zipObject } from 'es-toolkit'
import type { ReactNode } from 'react'
import { SelectField } from '@/components/select-field'
import { TextField } from '@/components/text-field'
import { ensSuffixes } from '@/contracts/wallet'
import { networkLabels } from '@/features/catalog/labels'
import { providerLabels } from '../labels'

const suffixLabels = zipObject([...ensSuffixes], [...ensSuffixes])

interface CollectorFieldsProps {
  identity: ReactNode
  ensName?: ReactNode
}

export function CollectorFields({ identity, ensName }: CollectorFieldsProps) {
  return (
    <div className="grid gap-x-6 gap-y-[19px] sm:grid-cols-2">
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
      <div className="flex items-end gap-2.5 [&>:last-child:not(:first-child)]:flex-1">
        <SelectField
          name="ensSuffix"
          label="Nome ENS"
          options={suffixLabels}
          className="w-[78px] gap-1 px-2.5"
        />
        {ensName}
      </div>
    </div>
  )
}
