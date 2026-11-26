import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { User } from '@/contracts/auth'
import { useLogout } from '../mutations'

export interface UserMenuProps {
  user: User
  children: ReactNode
}

interface UserMenuContentProps extends UserMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function UserMenuContent({
  user,
  children,
  open,
  onOpenChange,
}: UserMenuContentProps) {
  const logout = useLogout()

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link to="/perfil">Meu perfil</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/carteiras">Carteiras</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/favoritos">Lista de interesse</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => logout.mutate()}>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
