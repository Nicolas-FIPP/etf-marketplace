import { Link } from '@tanstack/react-router'
import { tv } from 'tailwind-variants/lite'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react'
import { Button } from '@/components/ui/button'
import { thumbnail } from '@/lib/nft-image'
import { promos } from './content'

const promo = tv({
  slots: {
    arc: 'absolute size-64 rounded-full border border-primary',
    copy: ['flex flex-1 flex-col items-end justify-center gap-2', 'pr-[30px] text-right'],
  },
})()

export function Promos() {
  return (
    <section aria-label="Promoções" className="hidden gap-7 lg:grid lg:grid-cols-2">
      {promos.map((item) => (
        <PromoCard key={item.title} {...item} />
      ))}
    </section>
  )
}

function PromoCard({ title, text, image, tab }: (typeof promos)[number]) {
  return (
    <article className="reveal zoom-image relative flex h-[250px] overflow-hidden rounded-lg bg-card">
      <img
        src={thumbnail(image)}
        alt=""
        loading="lazy"
        className="w-[42%] rounded-art object-cover xl:w-[287px]"
      />
      <span className={promo.arc({ class: 'top-[142px] -left-[191px]' })} />
      <span className={promo.arc({ class: 'top-[134px] -left-[199px]' })} />
      <div className={promo.copy()}>
        <h2 className="text-subtitle xl:whitespace-pre">{title}</h2>
        <p className="pl-1 text-body text-muted-foreground">{text}</p>
        <Button asChild className="h-10 w-[140px] shrink-0">
          <Link to="/" search={{ tab }} hash="catalogo">
            Explorar <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </article>
  )
}
