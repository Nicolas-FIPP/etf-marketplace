const decimal = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 })

export function formatDecimal(value: string) {
  return decimal.format(value as Intl.StringNumericLiteral)
}

const eth = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 18,
  useGrouping: false,
})

export function formatEth(value: string) {
  return eth.format(value as Intl.StringNumericLiteral)
}

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}
