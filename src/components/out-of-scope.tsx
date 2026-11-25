import type { ComponentProps } from 'react'
import { toast } from 'sonner'

export function OutOfScope(props: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      onClick={() => toast.info('Recurso indisponível nesta demonstração.')}
      {...props}
    />
  )
}
