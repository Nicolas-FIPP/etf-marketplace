import { benefits } from './content'
import { Newsletter } from './newsletter'

export function Benefits() {
  return (
    <div className="grid grid-cols-[297fr_266fr_266fr_371fr] pt-8 pb-4">
      {benefits.map((benefit) => (
        <Benefit key={benefit.title} {...benefit} />
      ))}
      <Newsletter />
    </div>
  )
}

function Benefit({ initial, title, text }: (typeof benefits)[number]) {
  return (
    <section className="border-r border-primary px-4 first:pl-12">
      <span className="circle size-[74px] bg-primary text-title text-primary-foreground">
        {initial}
      </span>
      <h2 className="mt-3 text-section leading-5">{title}</h2>
      <p className="mt-2 max-w-[205px] text-sm leading-[22px] text-muted-foreground">
        {text}
      </p>
    </section>
  )
}
