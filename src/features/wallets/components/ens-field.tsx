import { zipObject } from 'es-toolkit'
import type { ReactNode } from 'react'
import { SelectField } from '@/components/select-field'
import { TextField } from '@/components/text-field'
import { ensSuffixes } from '@/contracts/wallet'

const suffixLabels = zipObject([...ensSuffixes], [...ensSuffixes])

export function EnsField({ children }: { children?: ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <div className="w-[78px] whitespace-nowrap">
        <SelectField
          name="ensSuffix"
          label="Nome ENS"
          options={suffixLabels}
          className="w-full gap-1 px-2.5"
        />
      </div>
      {children}
    </div>
  )
}

export function EnsNameField() {
  return (
    <div className="flex-1">
      <TextField name="ensName" label="Domínio ENS" hideLabel />
    </div>
  )
}
