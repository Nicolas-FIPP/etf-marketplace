export function FormError({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p role="alert" className="text-center text-sm text-destructive">
      {message}
    </p>
  )
}
