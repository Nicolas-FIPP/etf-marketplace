import { FaFacebookF } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { auth } from './auth.styles'

const providers = [
  { name: 'Google', icon: <FcGoogle className="size-5" /> },
  { name: 'Facebook', icon: <FaFacebookF className="size-5 text-[#4267b2]" /> },
]

export function SocialButtons() {
  return (
    <div className="mt-10 grid gap-4 lg:mt-6 lg:gap-3">
      <div className="flex items-center gap-3 text-[13px] lg:-mx-20">
        <hr className="flex-1" />
        Ou continue com
        <hr className="flex-1" />
      </div>
      {providers.map(({ name, icon }) => (
        <Button key={name} asChild variant="outline" className={auth.social()}>
          <OutOfScope>
            {icon} Continuar com {name}
          </OutOfScope>
        </Button>
      ))}
    </div>
  )
}
