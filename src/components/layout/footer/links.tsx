import { OutOfScope } from '@/components/out-of-scope'
import { columns } from './content'
import { SocialLinks } from './social-links'

export function Links() {
  return (
    <div className="grid-footer pt-7 pb-[30px]">
      {Object.entries(columns).map(([title, items]) => (
        <section key={title}>
          <h2 className="text-lg font-bold">{title}</h2>
          <ul className="text-sm leading-[30px]">
            {items.map((item) => (
              <li key={item}>
                <OutOfScope className="hover:text-highlight">{item}</OutOfScope>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <SocialLinks />
    </div>
  )
}
