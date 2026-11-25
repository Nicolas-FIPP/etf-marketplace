import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Nft } from '@/contracts/nft'
import { networkLabels } from '@/features/catalog/labels'
import { Rating } from './rating'

const TRIGGER =
  'h-full flex-none rounded-none border-0 border-b-[3px] border-transparent px-0 pb-3 text-base font-normal text-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:font-bold data-[state=active]:text-highlight data-[state=active]:shadow-none lg:text-[17px]'

export function DescriptionTabs({ nft }: { nft: Nft }) {
  const network = networkLabels[nft.network]
  const facts = [
    {
      title: 'Rede:',
      text: `Cunhado na ${network} com procedência imutável e metadados armazenados no IPFS.`,
    },
    {
      title: 'Contrato:',
      text: `${nft.contract} • Contrato inteligente ERC-721 verificado.`,
    },
    {
      title: 'Direitos autorais:',
      text: 'Direitos autorais do criador: 5% nas vendas secundárias, pagos automaticamente pelos mercados compatíveis.',
    },
  ]

  return (
    <Tabs defaultValue="details" className="mt-24 hidden gap-3 lg:flex">
      <TabsList className="!h-[29px] w-full justify-start gap-8 rounded-none border-b border-secondary bg-transparent p-0">
        <TabsTrigger value="details" className={TRIGGER}>
          Detalhes do NFT
        </TabsTrigger>
        <TabsTrigger value="reviews" className={TRIGGER}>
          Avaliações de colecionadores ({nft.reviews})
        </TabsTrigger>
      </TabsList>
      <TabsContent value="details" className="text-sm leading-6 text-muted-foreground">
        <p>
          {nft.name} é uma obra digital finalizada à mão da coleção Kurio Editions. Cada
          atributo fica armazenado nos metadados do token e verificado na {network}. A
          obra explora identidade, movimento e luz em um mundo digital sem fronteiras.
        </p>
        <p className="mt-6">
          A propriedade inclui a arte em alta resolução, lançamentos exclusivos para
          colecionadores e um registro permanente de procedência registrada na rede.{' '}
          {nft.creator} recebe 5% de direitos autorais nas vendas secundárias, apoiando
          novos trabalhos e lançamentos da comunidade.
        </p>
        {facts.map(({ title, text }) => (
          <section key={title} className="mt-3">
            <h3 className="font-bold text-foreground">{title}</h3>
            <p>{text}</p>
          </section>
        ))}
      </TabsContent>
      <TabsContent value="reviews">
        <Rating rating={nft.rating} reviews={nft.reviews} />
      </TabsContent>
    </Tabs>
  )
}
