import { Image } from 'lucide-react'
import { type ChangeEvent, useRef } from 'react'
import { useController } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { getImageError, readImage } from '../read-image'

export function AvatarField() {
  const { field } = useController({ name: 'avatar' })
  const input = useRef<HTMLInputElement>(null)

  async function selectFile({ target }: ChangeEvent<HTMLInputElement>) {
    const file = target.files?.[0]
    if (!file) return

    const error = getImageError(file)
    if (error) toast.error(error)
    else field.onChange(await readImage(file))
    target.value = ''
  }

  return (
    <div>
      <p className="mb-2.5 text-[15px] leading-4">Avatar</p>
      <input
        ref={input}
        type="file"
        accept="image/*"
        aria-label="Escolher avatar"
        onChange={selectFile}
        className="sr-only"
        tabIndex={-1}
      />
      <div className="flex items-center gap-5">
        <span className="circle size-[50px] overflow-hidden border bg-secondary/40 text-primary">
          {field.value ? (
            <img src={field.value} alt="Seu avatar" className="size-full object-cover" />
          ) : (
            <Image className="size-5" />
          )}
        </span>
        <Button
          className="h-10 w-[98px] rounded-sm font-bold"
          onClick={() => input.current?.click()}
          type="button"
        >
          Alterar
        </Button>
        <button
          type="button"
          className="text-sm"
          disabled={!field.value}
          onClick={() => field.onChange(null)}
        >
          Remover
        </button>
      </div>
    </div>
  )
}
