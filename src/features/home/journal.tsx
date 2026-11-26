import { useMemo } from 'react'
import { OutOfScope } from '@/components/out-of-scope'
import {
  autoplay,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from '@/components/ui/carousel'
import { thumbnail } from '@/lib/nft-image'
import { posts } from './content'

const SLIDE_DELAY = 4500

export function Journal() {
  const plugins = useMemo(() => [autoplay(SLIDE_DELAY)], [])

  return (
    <Carousel
      aria-labelledby="journal-title"
      opts={{ align: 'start' }}
      plugins={plugins}
      className="mt-12 lg:mt-0"
    >
      <h2 id="journal-title" className="text-center text-heading">
        Diário da Cunhagem
      </h2>
      <p className="mt-3 text-center text-sm leading-[18px] text-muted-foreground">
        Histórias, guias e insights para colecionadores sobre o universo da propriedade
        digital.
      </p>
      <CarouselContent className="-ml-4 pt-10 lg:-ml-6">
        {posts.map((post) => (
          <CarouselItem
            key={post.title}
            className="basis-[78%] pl-4 sm:basis-1/2 lg:basis-1/4 lg:pl-6 xl:basis-[292px]"
          >
            <PostCard {...post} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots
        label={(index) => `Artigo ${index + 1}`}
        className="mt-5 justify-center"
        dotClassName="size-2"
      />
    </Carousel>
  )
}

function PostCard({ title, text, meta, image }: (typeof posts)[number]) {
  return (
    <article className="reveal zoom-image h-full rounded-lg bg-card">
      <img
        src={thumbnail(`/nfts/${image}.webp`)}
        alt=""
        loading="lazy"
        width={268}
        height={195}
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
