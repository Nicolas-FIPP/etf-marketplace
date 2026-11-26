import Big from 'big.js'
import DeleteIcon from '@/assets/icons/delete.svg?react'
import { Price } from '@/components/price'
import { QuantityStepper } from '@/components/quantity-stepper'
import type { CartItem } from '@/contracts/cart'
import { useRemoveItem, useSetQuantity } from '../mutations'
import { cart } from './cart.styles'
import { CartNft } from './cart-nft'

export function CartRow({ item }: { item: CartItem }) {
  const { id, nft, editionId, quantity } = item
  const setQuantity = useSetQuantity(id)
  const removeItem = useRemoveItem(id)
  const edition = nft.editions.find((candidate) => candidate.id === editionId)
  const total = Big(nft.price).times(quantity).toFixed()

  return (
    <article className={cart.row({ class: cart.columns() })}>
      <CartNft item={item} edition={edition}>
        <p className="mt-[18px] text-lg leading-4 font-bold whitespace-nowrap text-highlight max-[359px]:text-base lg:hidden">
          <Price value={total} />
        </p>
      </CartNft>
      <p className="hidden leading-4 font-bold text-muted-foreground lg:block">
        <Price value={nft.price} />
      </p>
      <div className={cart.stepper()}>
        <QuantityStepper
          size="cart-step"
          quantity={quantity}
          available={edition?.available ?? 0}
          onChange={setQuantity.mutate}
        />
      </div>
      <p className="hidden leading-4 font-bold text-highlight lg:block">
        <Price value={total} />
      </p>
      <button
        type="button"
        aria-label={`Remover ${nft.name}`}
        onClick={() => removeItem.mutate()}
        className={cart.remove()}
      >
        <DeleteIcon />
      </button>
    </article>
  )
}
