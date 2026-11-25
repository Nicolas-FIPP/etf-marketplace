import { Link, useNavigate } from '@tanstack/react-router'
import {
  Download,
  Heart,
  LogOut,
  MapPin,
  ShoppingCart,
  SquareActivity,
  TriangleAlert,
  User,
} from 'lucide-react'
import { OutOfScope } from '@/components/out-of-scope'
import { useLogout } from '@/features/auth/mutations'
import { accountNav } from './account-nav.styles'

const links = [
  { to: '/perfil', label: 'Dados do perfil', Icon: User },
  { to: '/carteiras', label: 'Carteiras', Icon: MapPin },
] as const

const unavailable = [
  { label: 'Atividade', Icon: ShoppingCart },
  { label: 'Lista de interesse', Icon: Heart },
  { label: 'Ofertas', Icon: SquareActivity },
  { label: 'Arquivos baixados', Icon: Download },
  { label: 'Suporte', Icon: TriangleAlert },
]

export function AccountNav() {
  const logout = useLogout()
  const navigate = useNavigate()
  const goHome = () => navigate({ to: '/' })

  return (
    <nav aria-label="Meu perfil" className={accountNav.root()}>
      <h2 className="hidden px-2.5 pt-2 pb-2.5 text-subtitle leading-4 lg:block">
        Meu perfil
      </h2>
      {links.map(({ to, label, Icon }) => (
        <Link key={to} to={to} className={accountNav.item()}>
          <Icon className={accountNav.icon()} /> {label}
        </Link>
      ))}
      {unavailable.map(({ label, Icon }) => (
        <OutOfScope key={label} className={accountNav.item({ class: 'max-lg:hidden' })}>
          <Icon className={accountNav.icon()} /> {label}
        </OutOfScope>
      ))}
      <button
        type="button"
        onClick={() => logout.mutateAsync().then(goHome, goHome)}
        className={accountNav.item({ class: accountNav.logout() })}
      >
        <LogOut className={accountNav.icon()} /> Sair
      </button>
    </nav>
  )
}
