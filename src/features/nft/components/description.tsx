import type { Nft } from '@/contracts/nft'
import { networkLabels } from '@/features/catalog/labels'

export function Description({ nft }: { nft: Nft }) {
  const network = networkLabels[nft.network]

  return (
    <div className="text-body text-muted-foreground">
      <p>
        {nft.name} é uma obra digital finalizada à mão da coleção Kurio Editions. Cada
        atributo fica armazenado nos metadados do token e verificado na {network}. A obra
        explora identidade, movimento e luz em um mundo digital sem fronteiras.
      </p>
      <p className="mt-6">
        A propriedade inclui a arte em alta resolução, lançamentos exclusivos para
        colecionadores e um registro permanente de procedência registrada na rede.{' '}
        {nft.creator} recebe 5% de direitos autorais nas vendas secundárias, apoiando
        novos trabalhos e lançamentos da comunidade.
      </p>
      <Fact title="Rede:">
        Cunhado na {network} com procedência imutável e metadados armazenados no IPFS.
      </Fact>
      <Fact title="Contrato:">
        {nft.contract} • Contrato inteligente ERC-721 verificado.
      </Fact>
      <Fact title="Direitos autorais:">
        Direitos autorais do criador: 5% nas vendas secundárias, pagos automaticamente
        pelos mercados compatíveis.
      </Fact>
    </div>
  )
}

interface FactProps {
  title: string
  children: React.ReactNode
}

function Fact({ title, children }: FactProps) {
  return (
    <section className="mt-3">
      <h3 className="font-bold text-foreground">{title}</h3>
      <p>{children}</p>
    </section>
  )
}
