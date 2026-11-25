import { Mail } from 'lucide-react'
import LinkedinIcon from '@/assets/icons/linkedin-plain.svg?react'
import TwitterIcon from '@/assets/icons/twitter-plain.svg?react'
import { OutOfScope } from '@/components/out-of-scope'

export function ShareLinks() {
  return (
    <div className="flex items-center gap-2 text-[15px] leading-4 font-bold">
      Compartilhar este NFT:
      <OutOfScope aria-label="Compartilhar no LinkedIn">
        <LinkedinIcon />
      </OutOfScope>
      <OutOfScope aria-label="Compartilhar por e-mail">
        <Mail className="size-[18px]" />
      </OutOfScope>
      <OutOfScope aria-label="Compartilhar no Twitter">
        <TwitterIcon />
      </OutOfScope>
    </div>
  )
}
