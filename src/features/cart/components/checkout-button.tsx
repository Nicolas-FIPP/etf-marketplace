import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { useSessionState } from '@/features/auth/session-store'
import { useAuthDialog } from '@/features/auth/use-auth-dialog'
import { cart } from './cart.styles'

export function CheckoutButton({ available }: { available: boolean }) {
  const signedIn = useSessionState(({ token }) => token !== null)
  const navigate = useNavigate()
  const { open } = useAuthDialog()

  function checkout() {
    if (!signedIn) return open('login')
    navigate({ to: '/pagamento' })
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
