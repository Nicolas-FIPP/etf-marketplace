import { Link, type LinkProps } from '@tanstack/react-router'
import { OutOfScope } from '@/components/out-of-scope'
import { linkColumns } from './link-columns'
import { SocialLinks } from './social-links'

export function Links() {
  return (
    <div className="grid-footer pt-7 pb-[30px]">
      {Object.entries(linkColumns).map(([title, items]) => (
        <section key={title}>
          <h2 className="text-lg font-bold">{title}</h2>
          <ul className="text-sm leading-[30px]">
            {items.map((item) => (
              <li key={item.label}>
                <FooterLink {...item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <SocialLinks />
    </div>
  )
}

interface FooterLinkProps {
  label: string
  link?: LinkProps
}

function FooterLink({ label, link }: FooterLinkProps) {
  const className = 'hover:text-highlight'
  if (!link) return <OutOfScope className={className}>{label}</OutOfScope>

  return (
    <Link {...link} className={className}>
      {label}
    </Link>
  )
}
