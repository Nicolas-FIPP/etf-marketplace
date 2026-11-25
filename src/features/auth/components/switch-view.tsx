import type { AuthView } from '../auth-view'
import { useAuthDialog } from '../use-auth-dialog'

const options: Record<AuthView, { label: string; target: AuthView }> = {
  login: { label: 'Novo na Kurio? Crie uma conta', target: 'signup' },
  signup: { label: 'Já tem uma conta? Entre', target: 'login' },
}

export function SwitchView({ view }: { view: AuthView }) {
  const { open } = useAuthDialog()
  const { label, target } = options[view]

  return (
    <button
      type="button"
      onClick={() => open(target)}
      className="mt-10 text-[15px] leading-5 text-muted-foreground lg:hidden"
    >
      {label}
    </button>
  )
}
