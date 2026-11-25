import { Benefits } from './benefits'
import { Contact } from './contact'
import { Links } from './links'

export function Footer() {
  return (
    <footer className="mt-24 hidden lg:block">
      <div className="bg-card">
        <Benefits />
        <Contact />
        <Links />
      </div>
      <p className="pt-3 text-center text-sm">
        © 2026 Kurio. Propriedade digital para todos.
      </p>
    </footer>
  )
}
