import { Mail } from 'lucide-react'
import LinkedinIcon from '@/assets/icons/linkedin-plain.svg?react'
import TwitterIcon from '@/assets/icons/twitter-plain.svg?react'

export function ShareLinks({ name }: { name: string }) {
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(`${name} na Kurio`)

  const links = [
    {
      label: 'Compartilhar no LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      icon: <LinkedinIcon />,
    },
    {
      label: 'Compartilhar por e-mail',
      href: `mailto:?subject=${text}&body=${url}`,
      icon: <Mail className="size-[18px]" />,
    },
    {
      label: 'Compartilhar no Twitter',
      href: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      icon: <TwitterIcon />,
    },
  ]

  return (
    <div className="mt-3 flex items-center gap-2 text-label">
      Compartilhar este NFT:
      {links.map(({ label, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
          {icon}
        </a>
      ))}
    </div>
  )
}
