import { OutOfScope } from '@/components/out-of-scope'
import { posts } from './content'

export function Journal() {
  return (
    <section className="hidden lg:block">
      <h2 className="text-center text-heading">Diário da Cunhagem</h2>
      <p className="mt-3 text-center text-sm leading-[18px] text-muted-foreground">
        Histórias, guias e insights para colecionadores sobre o universo da propriedade
        digital.
      </p>
      <div className="mt-10 grid grid-cols-4 gap-6 xl:grid-cols-[repeat(4,268px)]">
        {posts.map((post) => (
          <PostCard key={post.title} {...post} />
        ))}
      </div>
    </section>
  )
}

function PostCard({ title, text, meta, image }: (typeof posts)[number]) {
  return (
    <article className="reveal zoom-image rounded-lg bg-card">
      <img
        src={`/nfts/${image}.webp`}
        alt=""
        loading="lazy"
        className="h-[195px] w-full object-cover object-top"
      />
      <div className="space-y-2 px-4 py-3">
        <p className="text-caption font-medium whitespace-pre-wrap text-muted-foreground">
          {meta}
        </p>
        <h3 className="text-base leading-5 font-bold">{title}</h3>
        <p className="text-caption font-medium text-muted-foreground">{text}</p>
        <OutOfScope className="text-caption font-bold text-highlight">
          Ler mais →
        </OutOfScope>
      </div>
    </article>
  )
}
