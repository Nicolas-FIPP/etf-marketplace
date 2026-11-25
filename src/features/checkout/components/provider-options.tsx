import { Wallet } from 'lucide-react'
import { useController } from 'react-hook-form'
import { providers } from '@/contracts/wallet'
import { providerLabels } from '@/features/wallets/labels'
import { checkout } from './checkout.styles'

export function ProviderOptions() {
  const { field } = useController({ name: 'provider' })

  return (
    <fieldset className="mt-4 space-y-4">
      <legend className="mb-4 w-full text-base leading-4 font-bold lg:mb-[19px] lg:text-center lg:text-[17px]">
        Carteira e rede
      </legend>
      {providers.map((provider) => (
        <label key={provider} className={checkout.provider()}>
          <span aria-hidden className={checkout.mark()}>
            {provider === 'coinbase' ? (
              <Wallet className="size-5" />
            ) : (
              providerLabels[provider][0]
            )}
          </span>
          <span className="flex-1 text-sm lg:order-last lg:text-[15px]">
            {providerLabels[provider]}
          </span>
          <input
            type="radio"
            name="provider-option"
            checked={field.value === provider}
            onChange={() => field.onChange(provider)}
            className={checkout.radio()}
          />
        </label>
      ))}
    </fieldset>
  )
}
