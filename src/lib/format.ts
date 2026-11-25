const decimal = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 })

export function formatDecimal(value: string) {
  return decimal.format(value as Intl.StringNumericLiteral)
}
