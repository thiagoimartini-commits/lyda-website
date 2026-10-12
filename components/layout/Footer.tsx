import { Container } from '@/components/layout/Container'
import { Logo } from '@/components/ui/Logo'
import { site, whatsappUrl } from '@/lib/site'
import s from './Footer.module.css'

const columns = [
  { title: 'Produtos', links: [
    { label: 'Alto desempenho',  href: '#bikes' },
    { label: 'Urbana e prática', href: '#bikes' },
  ]},
  { title: 'Lyda', links: [
    { label: 'Nossa história',     href: '#visao' },
    { label: 'Nossas lojas',       href: '#lojas' },
  ]},
  { title: 'Contato', links: [
    { label: 'WhatsApp',   href: whatsappUrl() },
    { label: 'Instagram',  href: site.instagram },
    { label: site.email,   href: `mailto:${site.email}` },
  ]},
]

export function Footer() {
  return (
    <footer className={s.footer_wrap} data-theme="dark">
      <Container className={s.footer_contain}>
        <div className={s.footer_layout}>
          <div className={s.footer_content}>
            <Logo className={s.footer_logo} />
            <p className={s.footer_paragraph}>
              Bikes elétricas pra viver a Grande Floripa com liberdade — sem trânsito, sem CNH,
              sem procurar vaga.
            </p>
          </div>

          <div className={s.footer_columns}>
            {columns.map((col) => (
              <div key={col.title} className={s.footer_column}>
                <h2 className={s.footer_column_title}>{col.title}</h2>
                <ul className={s.footer_list}>
                  {col.links.map((l) => {
                    const external = l.href.startsWith('http')
                    return (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className={s.footer_link}
                          data-underline
                          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          {l.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={s.footer_watermark_wrap}>
          <div data-footer-mark><Logo className={s.footer_watermark} title="" /></div>
        </div>

        <div className={s.footer_bottom}>
          <p className={s.footer_legal}>© 2026 Lyda Bikes. Todos os direitos reservados.</p>
          <p className={s.footer_legal}>{site.region}</p>
        </div>
      </Container>
    </footer>
  )
}
