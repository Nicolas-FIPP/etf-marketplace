import FacebookIcon from '@/assets/icons/facebook.svg?react'
import InstagramIcon from '@/assets/icons/instagram.svg?react'
import LinkedinIcon from '@/assets/icons/linkedin.svg?react'
import TwitterIcon from '@/assets/icons/twitter.svg?react'
import YoutubeIcon from '@/assets/icons/youtube.svg?react'
import { OutOfScope } from '@/components/out-of-scope'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const benefits = [
  {
    initial: 'W',
    title: 'Segurança da carteira',
    text: 'Proteja sua carteira e colecione arte digital verificada com confiança.',
  },
  {
    initial: 'C',
    title: 'Criadores em destaque',
    text: 'Conheça artistas, estúdios e comunidades que moldam a cultura digital na rede.',
  },
  {
    initial: 'D',
    title: 'Alertas de lançamentos',
    text: 'Receba calendários de cunhagem, novidades de listas de acesso e análises do mercado.',
  },
]

const columns = [
  {
    title: 'Meu perfil',
    items: [
      'Meu perfil',
      'Minha coleção',
      'Atividade',
      'Estúdio do criador',
      'Lista de interesse',
    ],
  },
  {
    title: 'Central de ajuda',
    items: [
      'Central de ajuda',
      'Como comprar NFTs',
      'Carteira e segurança',
      'Política do mercado',
      'Denunciar item',
    ],
  },
  {
    title: 'Coleções',
    items: ['Arte digital', 'Fotografia', 'Música', 'Arte 3D', 'Utilidade'],
  },
]

const socialLinks = [
  { name: 'Facebook', Icon: FacebookIcon },
  { name: 'Instagram', Icon: InstagramIcon },
  { name: 'Twitter', Icon: TwitterIcon },
  { name: 'LinkedIn', Icon: LinkedinIcon },
  { name: 'YouTube', Icon: YoutubeIcon },
]

export function Footer() {
  return (
    <footer className="mt-24 hidden lg:block">
      <div className="bg-card">
        <div className="grid grid-cols-[297fr_266fr_266fr_371fr] pt-8 pb-4">
          {benefits.map(({ initial, title, text }) => (
            <section
              key={title}
              className="border-r border-primary pr-4 pl-4 first:pl-12"
            >
              <span className="grid size-[74px] place-items-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                {initial}
              </span>
              <h2 className="mt-3 text-[17px] leading-5 font-bold">{title}</h2>
              <p className="mt-2 max-w-[205px] text-sm leading-[22px] text-muted-foreground">
                {text}
              </p>
            </section>
          ))}
          <Newsletter />
        </div>
        <div className="grid h-[88px] grid-cols-[303fr_303fr_303fr_228fr] items-center bg-secondary px-8 text-sm leading-[22px]">
          <strong className="tracking-widest">KURIO</strong>
          <p className="max-w-60">Feito para colecionadores, criadores e cultura</p>
          <p>contato@email.com</p>
          <p>+55 11 4002 8922</p>
        </div>
        <div className="grid grid-cols-[303fr_303fr_303fr_228fr] px-8 pt-7 pb-[30px]">
          {columns.map(({ title, items }) => (
            <section key={title}>
              <h2 className="text-lg font-bold">{title}</h2>
              <ul className="text-sm leading-[30px]">
                {items.map((item) => (
                  <li key={item}>
                    <OutOfScope className="hover:text-highlight">{item}</OutOfScope>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <SocialLinks />
        </div>
      </div>
      <p className="pt-3 text-center text-sm">
        © 2026 Kurio. Propriedade digital para todos.
      </p>
    </footer>
  )
}

function Newsletter() {
  return (
    <section className="pr-[30px] pl-4">
      <h2 className="pt-1 text-lg leading-4 font-bold">
        Antecipe-se ao próximo lançamento
      </h2>
      <div className="mt-4 flex">
        <Input
          type="email"
          aria-label="E-mail para novidades"
          placeholder="digite seu e-mail..."
          className="h-10 rounded-r-none border-0 bg-secondary"
        />
        <Button asChild className="h-10 w-[85px] rounded-l-none text-lg font-bold">
          <OutOfScope>Enviar</OutOfScope>
        </Button>
      </div>
      <p className="mt-4 text-[13px] leading-[22px] text-muted-foreground">
        Receba lançamentos selecionados, histórias de criadores e novidades do mercado.
      </p>
    </section>
  )
}

function SocialLinks() {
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
      <p className="mt-1.5 w-fit rounded-sm border border-input bg-secondary px-2 py-1.5 text-[9px] font-bold whitespace-nowrap text-highlight">
        METAMASK &nbsp;•&nbsp; WALLETCONNECT &nbsp;•&nbsp; COINBASE
      </p>
    </section>
  )
}
