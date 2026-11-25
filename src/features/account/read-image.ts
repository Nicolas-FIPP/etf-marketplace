const MAX_SIZE = 500_000

export function getImageError({ type, size }: File) {
  if (!type.startsWith('image/')) return 'Escolha um arquivo de imagem.'
  if (size > MAX_SIZE) return 'Use uma imagem de até 500 KB.'
}

export function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
