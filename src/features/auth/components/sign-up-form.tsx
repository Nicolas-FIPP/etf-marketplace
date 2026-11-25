import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { FormError } from '@/components/form-error'
import { FormField } from '@/components/form-field'
import { PasswordField } from '@/components/password-field'
import { Button } from '@/components/ui/button'
import { signUpSchema } from '@/contracts/auth'
import { applyApiErrors } from '../apply-api-errors'
import { useSignUp } from '../mutations'
import { auth } from './auth.styles'

const formSchema = signUpSchema
  .extend({ confirmation: z.string() })
  .refine(({ password, confirmation }) => password === confirmation, {
    path: ['confirmation'],
    message: 'As senhas não coincidem.',
  })

export function SignUpForm({ onSuccess }: { onSuccess: () => void }) {
  const signUp = useSignUp()
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { username: '', email: '', password: '', confirmation: '' },
  })
  const { errors } = formState

  const submit = handleSubmit(({ confirmation, ...values }) =>
    signUp.mutateAsync(values).then(onSuccess, (error) => {
      applyApiErrors(error, setError)
    }),
  )

  return (
    <form noValidate onSubmit={submit} className={auth.form()}>
      <FormField
        label="Nome de usuário"
        autoFocus
        autoComplete="username"
        error={errors.username?.message}
        {...register('username')}
      />
      <FormField
        label="Digite seu e-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <PasswordField
        label="Senha"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <PasswordField
        label="Confirmar senha"
        autoComplete="new-password"
        error={errors.confirmation?.message}
        {...register('confirmation')}
      />
      <FormError message={errors.root?.message} />
      <Button type="submit" disabled={signUp.isPending} className={auth.submit()}>
        Criar <span className="lg:hidden">perfil</span>
        <span className="max-lg:hidden">conta</span>
      </Button>
    </form>
  )
}
