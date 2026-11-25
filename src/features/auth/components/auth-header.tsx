import { DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { AuthView } from '../auth-view'
import { useAuthDialog } from '../use-auth-dialog'

const content: Record<AuthView, { title: string; description: string }> = {
  login: {
    title: 'Entrar',
    description: 'Entre para gerenciar sua carteira, coleção e perfil de criador.',
  },
  signup: {
    title: 'Criar perfil de colecionador',
    description: 'Crie seu perfil de colecionador e conecte uma carteira quando quiser.',
  },
}

export function AuthHeader({ view }: { view: AuthView }) {
  const { title, description } = content[view]

  return (
    <header className="mb-8 text-center lg:-mx-8 lg:mb-6">
      <p className="mt-12 mb-[83px] text-[32px] leading-10 font-bold tracking-widest lg:hidden">
        KURIO
      </p>
      <DialogTitle className="text-lg lg:sr-only">{title}</DialogTitle>
      <ViewTabs view={view} />
      <DialogDescription className="text-[13px] leading-4 text-foreground max-lg:sr-only">
        {description}
      </DialogDescription>
    </header>
  )
}

function ViewTabs({ view }: { view: AuthView }) {
  const { open } = useAuthDialog()

  return (
    <div className="mb-10 hidden justify-center text-xl font-medium lg:flex">
      <button
        type="button"
        aria-pressed={view === 'login'}
        onClick={() => open('login')}
        className="border-r border-primary pr-2 leading-5 aria-pressed:text-highlight"
      >
        Entrar
      </button>
      <button
        type="button"
        aria-pressed={view === 'signup'}
        onClick={() => open('signup')}
        className="pl-2 leading-5 aria-pressed:text-highlight"
      >
        Criar conta
      </button>
    </div>
  )
}
