import { Tabs } from 'radix-ui'
import { tv } from 'tailwind-variants/lite'
import type { Nft } from '@/contracts/nft'
import { Description } from './description'
import { Rating } from './rating'

const tab = tv({
  base: 'underline-tab h-[29px] border-b-[3px] pb-2 text-[17px] leading-4',
})

export function DescriptionTabs({ nft }: { nft: Nft }) {
  return (
    <Tabs.Root defaultValue="details" className="mt-24 hidden lg:block">
      <Tabs.List className="mb-3 flex h-[29px] gap-8 border-b border-secondary">
        <Tabs.Trigger value="details" className={tab()}>
          Detalhes do NFT
        </Tabs.Trigger>
        <Tabs.Trigger value="reviews" className={tab()}>
          Avaliações de colecionadores ({nft.reviews})
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="details">
        <Description nft={nft} />
      </Tabs.Content>
      <Tabs.Content value="reviews">
        <Rating rating={nft.rating} reviews={nft.reviews} />
      </Tabs.Content>
    </Tabs.Root>
  )
}
