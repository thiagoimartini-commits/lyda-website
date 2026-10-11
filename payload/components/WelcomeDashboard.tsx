import type { Icon } from '@phosphor-icons/react'
import { Bell, FileText, Gear, Image, Tray, Users } from '@phosphor-icons/react/dist/ssr'
import styles from './WelcomeDashboard.module.css'

type Tool = { title: string; href: string; icon: Icon; description: string }

const tools: Tool[] = [
  { title: 'Leads',                 href: '/admin/collections/form-submissions',        icon: Tray,
    description: 'Contatos do formulário do site. Acompanhe o status de Novo → Convertido.' },
  { title: 'Notificações',          href: '/admin/collections/notification-recipients', icon: Bell,
    description: 'Quem recebe um e-mail a cada novo lead.' },
  { title: 'Blog',                  href: '/admin/collections/posts',                   icon: FileText,
    description: 'Crie, edite e publique artigos.' },
  { title: 'Mídia',                 href: '/admin/collections/media',                   icon: Image,
    description: 'Envie e organize imagens e arquivos. Armazenados no Cloudflare R2.' },
  { title: 'Configurações do Site', href: '/admin/globals/site-settings',               icon: Gear,
    description: 'Nome, e-mail, WhatsApp, endereço e redes sociais.' },
  { title: 'Usuários',              href: '/admin/collections/users',                   icon: Users,
    description: 'Quem tem acesso a este painel.' },
]

export function WelcomeDashboard() {
  return (
    <section className={styles.welcome}>
      <h2 className={styles.welcome__heading}>Bem-vindo ao painel da Lyda</h2>
      <p className={styles.welcome__lead}>
        Aqui você gerencia os leads, o conteúdo e as configurações do site. As alterações são publicadas na hora,
        exceto posts marcados como Rascunho.
      </p>
      <div className={styles.welcome__grid}>
        {tools.map((tool) => {
          const IconComponent = tool.icon
          return (
            <a key={tool.href} href={tool.href} className={styles.card}>
              <IconComponent weight="bold" size={32} className={styles.card__icon} />
              <div className={styles.card__title}>{tool.title}</div>
              <div className={styles.card__desc}>{tool.description}</div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
