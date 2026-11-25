import { Button } from '@/components/ui/button'
import { useAuthDialog } from '../use-auth-dialog'

export function SignInRequired() {
  const { open } = useAuthDialog()

  return (
    <section className="grid justify-items-center gap-6 py-32 text-center">
      <h1 className="text-title">Entre para continuar</h1>
      <Button onClick={() => open('login')}>Entrar</Button>
    </section>
  )
}
