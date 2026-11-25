import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useAddToCart } from '@/features/cart/mutations'
import type { EditionState } from './use-edition'

export function usePurchase(nftId: string, edition: EditionState) {
  const { editionId, quantity, available } = edition
  const { mutate, isPending } = useAddToCart()
  const navigate = useNavigate()

  function add(onSuccess: () => void) {
    if (editionId) mutate({ nftId, editionId, quantity }, { onSuccess })
  }

  return {
    soldOut: available === 0,
    isPending,
    addToCart: () => add(() => toast.success('NFT adicionado ao carrinho.')),
    buy: () => add(() => navigate({ to: '/carrinho' })),
  }
}
