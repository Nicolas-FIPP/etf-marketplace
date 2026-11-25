import { OutOfScope } from '@/components/out-of-scope'
import { socialLinks } from './content'

export function SocialLinks() {
  return (
    <section>
      <h2 className="text-lg font-bold">Redes sociais</h2>
      <div className="mt-3 flex gap-2 text-primary">
        {socialLinks.map(({ name, Icon }) => (
          <OutOfScope key={name} aria-label={name}>
            <Icon />
          </OutOfScope>
        ))}
      </div>
      <h2 className="mt-6 text-lg font-bold whitespace-nowrap">Carteiras compatíveis</h2>
      <div className="mt-1.5 w-fit rounded-sm border border-input bg-secondary px-2 py-1.5">
        <p className="text-[9px] font-bold whitespace-nowrap text-highlight">
          METAMASK &nbsp;•&nbsp; WALLETCONNECT &nbsp;•&nbsp; COINBASE
        </p>
      </div>
    </section>
  )
}
