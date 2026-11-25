import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useSessionState } from '@/features/auth/session-store'
import { useAuthDialog } from '@/features/auth/use-auth-dialog'
import { cart } from './cart.styles'

export function CheckoutButton({ available }: { available: boolean }) {
  const signedIn = useSessionState(({ token }) => token !== null)
  const { open } = useAuthDialog()

  function checkout() {
    if (!signedIn) return open('login')
    toast.info('Pagamento disponível em breve.')
  }

  return (
    <Button
      variant="gradient"
      disabled={!available}
      onClick={checkout}
      className={cart.checkout()}
    >
      Conectar e finalizar
    </Button>
  )
}
