import { Link } from '@tanstack/react-router'
import { range } from 'es-toolkit'
import { ChevronRight } from 'lucide-react'
import { tv } from 'tailwind-variants/lite'

const pageLink = tv({
  base: [
    'grid size-[35px] place-items-center rounded-sm border text-lg',
    'hover:border-primary hover:text-highlight',
    'aria-[current=page]:border-primary aria-[current=page]:bg-primary',
    'aria-[current=page]:animate-pop aria-[current=page]:font-bold aria-[current=page]:text-primary-foreground',
  ],
})

interface PaginationProps {
  page: number
  totalPages: number
}

export function Pagination({ page, totalPages }: PaginationProps) {
  const pages = range(1, totalPages + 1)

  return (
    <nav
      aria-label="Paginação"
      className="flex justify-center gap-2 lg:pt-11 lg:justify-end"
    >
      {pages.map((number) => (
        <PageLink key={number} page={number} current={number === page}>
          {number}
        </PageLink>
      ))}
      {page < totalPages && (
        <PageLink page={page + 1} label="Próxima página">
          <ChevronRight className="size-4" />
        </PageLink>
      )}
    </nav>
  )
}

interface PageLinkProps {
  page: number
  current?: boolean
  label?: string
  children: React.ReactNode
}

function PageLink({ page, current, label, children }: PageLinkProps) {
  return (
    <Link
      to="/"
      search={(filters) => ({ ...filters, page })}
      hash="catalogo"
      activeProps={{ 'aria-current': undefined }}
      aria-current={current ? 'page' : undefined}
      aria-label={label ?? `Página ${page}`}
      className={pageLink()}
    >
      {children}
    </Link>
  )
}
