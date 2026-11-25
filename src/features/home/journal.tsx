import { OutOfScope } from '@/components/out-of-scope'

const posts = [
  {
    title: 'Como funciona a propriedade de NFTs',
    text: 'Aprenda a colecionar, negociar e verificar ativos digitais.',
    meta: '12 de setembro | Leitura de 6 min',
    image: 'neon-vessel',
  },
  {
    title: '10 artistas digitais para acompanhar',
    text: 'Conheça criadores que moldam a cultura digital.',
    meta: '13 de setembro | Leitura de 2 min',
    image: 'emerald-ape',
  },
  {
    title: 'Raridade, atributos e procedência',
    text: 'Entenda raridade, procedência, direitos autorais e utilidade.',
    meta: '15 de setembro | Leitura de 3 min',
    image: 'sage-nomad',
  },
  {
    title: 'Como proteger sua carteira',
    text: 'Proteja sua carteira, seus ativos e sua identidade.',
    meta: '15 de setembro | Leitura de 2 min',
    image: 'golden-beat',
  },
]

export function Journal() {
  return (
    <section className="hidden lg:block">
      <h2 className="text-center text-[28px] leading-[37px] font-bold">
        Diário da Cunhagem
      </h2>
      <p className="mt-3 text-center text-sm leading-[18px] text-muted-foreground">
        Histórias, guias e insights para colecionadores sobre o universo da propriedade
        digital.
      </p>
      <div className="mt-10 grid grid-cols-4 gap-6 xl:grid-cols-[repeat(4,268px)]">
        {posts.map(({ title, text, meta, image }) => (
          <article key={title} className="overflow-hidden rounded-lg bg-card">
            <img
              src={`/nfts/${image}.webp`}
              alt=""
              loading="lazy"
              className="h-[195px] w-full object-cover object-top"
            />
            <div className="space-y-2 px-4 py-3">
              <p className="text-xs text-highlight">{meta}</p>
              <h3 className="text-base leading-5 font-bold">{title}</h3>
              <p className="text-xs leading-4 text-muted-foreground">{text}</p>
              <OutOfScope className="text-xs font-bold text-highlight">
                Ler mais →
              </OutOfScope>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
