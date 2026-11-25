import { Link } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'

const ITEM =
  'grid size-[35px] place-items-center rounded-sm border text-lg aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:font-bold aria-[current=page]:text-primary-foreground'

interface PaginationProps {
  page: number
  totalPages: number
}

export function Pagination({ page, totalPages }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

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
      className={ITEM}
    >
      {children}
    </Link>
  )
}
