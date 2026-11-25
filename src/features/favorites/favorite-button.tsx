import { cn } from 'cn'
import type { ComponentProps } from 'react'
import { useFavorite } from './use-favorite'

interface FavoriteButtonProps extends ComponentProps<'button'> {
  nftId: string
}

export function FavoriteButton({ nftId, className, ...props }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorite(nftId)

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={toggle}
      className={cn(
        'aria-pressed:[&_path]:fill-current aria-pressed:[&_svg]:animate-pop',
        className,
      )}
      {...props}
    />
  )
}
