import { Button } from '@/components/ui/button'

export function ErrorMessage({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="grid justify-items-center gap-4 py-20 text-center">
      <p>Não foi possível carregar os dados.</p>
      <Button onClick={() => onRetry()}>Tentar novamente</Button>
    </div>
  )
}
