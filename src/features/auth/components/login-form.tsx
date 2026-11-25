import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { FormError } from '@/components/form-error'
import { FormField } from '@/components/form-field'
import { OutOfScope } from '@/components/out-of-scope'
import { PasswordField } from '@/components/password-field'
import { Button } from '@/components/ui/button'
import { credentialsSchema } from '@/contracts/auth'
import { applyApiErrors } from '../apply-api-errors'
import { useLogin } from '../mutations'
import { auth } from './auth.styles'

export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const login = useLogin()
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(credentialsSchema),
    defaultValues: { email: '', password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((credentials) =>
    login.mutateAsync(credentials).then(onSuccess, (error) => {
      applyApiErrors(error, setError)
    }),
  )

  return (
    <form noValidate onSubmit={submit} className={auth.form()}>
      <FormField
        label="contato@email.com"
        aria-label="E-mail"
        autoFocus
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <PasswordField
        label="Senha"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <OutOfScope className="justify-self-end text-sm leading-4 text-highlight">
        Esqueceu a senha?
      </OutOfScope>
      <FormError message={errors.root?.message} />
      <Button type="submit" disabled={login.isPending} className={auth.submit()}>
        {login.isPending ? 'Entrando...' : 'Entrar'}
      </Button>
    </form>
  )
}
