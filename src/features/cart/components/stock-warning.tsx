interface StockWarningProps {
  quantity: number
  available: number
}

export function StockWarning({ quantity, available }: StockWarningProps) {
  if (quantity <= available) return null

  return (
    <p role="status" className="mt-1 text-caption text-destructive">
      {available === 0 ? 'Edição esgotada' : `Restam apenas ${available}`}
    </p>
  )
}
