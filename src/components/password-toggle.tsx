import { Eye, EyeOff } from 'lucide-react'

interface PasswordToggleProps {
  visible: boolean
  onToggle: () => void
}

export function PasswordToggle({ visible, onToggle }: PasswordToggleProps) {
  const Icon = visible ? Eye : EyeOff

  return (
    <button
      type="button"
      aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
      onClick={onToggle}
      className="absolute inset-y-0 right-3 text-subtle"
    >
      <Icon className="size-5" />
    </button>
  )
}
