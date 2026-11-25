import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { FormField } from '@/components/form-field'
import { Button } from '@/components/ui/button'
import { couponSchema } from '@/contracts/cart'
import { getApiError } from '@/lib/api'
import { useApplyCoupon } from '../mutations'
import { cart } from './cart.styles'

export function CouponForm() {
  const { mutate, isPending } = useApplyCoupon()
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(couponSchema),
    defaultValues: { code: '' },
  })

  const submit = handleSubmit((coupon) =>
    mutate(coupon, {
      onError: (error) =>
        setError('code', {
          message: getApiError(error)?.message ?? 'Não foi possível aplicar o código.',
        }),
    }),
  )

  return (
    <form onSubmit={submit} noValidate>
      <FormField
        label="Digite o código promocional..."
        error={formState.errors.code?.message}
        className={cart.couponInput()}
        {...register('code')}
      >
        <Button
          type="submit"
          variant="gradient"
          disabled={isPending}
          className={cart.couponButton()}
        >
          Aplicar
        </Button>
      </FormField>
    </form>
  )
}
