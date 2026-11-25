import { Dialog, DialogContent } from '@/components/ui/dialog'
import type { AuthView } from '../auth-view'
import { useAuthDialog } from '../use-auth-dialog'
import { auth } from './auth.styles'
import { AuthHeader } from './auth-header'
import { LoginForm } from './login-form'
import { SignUpForm } from './sign-up-form'
import { SocialButtons } from './social-buttons'
import { SwitchView } from './switch-view'

const forms: Record<AuthView, typeof LoginForm> = {
  login: LoginForm,
  signup: SignUpForm,
}

function focusFirstField(event: Event) {
  event.preventDefault()
  const dialog = event.currentTarget as HTMLElement
  dialog.querySelector('input')?.focus()
}

export default function AuthDialog() {
  const { view, close } = useAuthDialog()
  if (!view) return null

  const Form = forms[view]

  return (
    <Dialog open onOpenChange={close}>
      <DialogContent className={auth.content()} onOpenAutoFocus={focusFirstField}>
        <AuthHeader view={view} />
        <Form onSuccess={close} />
        <SocialButtons />
        <SwitchView view={view} />
      </DialogContent>
    </Dialog>
  )
}
