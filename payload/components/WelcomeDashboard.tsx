import type { Icon } from '@phosphor-icons/react'
import { ArrowUpRight, Cube, FileText, Gear, Image, Users } from '@phosphor-icons/react/dist/ssr'
import type { ServerProps } from 'payload'
import styles from './WelcomeDashboard.module.css'

// Icon per slug. A new collection/global shows up on the dashboard on its own (with the fallback icon);
// add its slug here — and to custom.css for the sidebar — to give it a proper one.
const icons: Record<string, Icon> = {
  posts:           FileText,
  media:           Image,
  users:           Users,
  'site-settings': Gear,
}

type Tool = { slug: string; title: string; description?: string; href: string; count?: number }

const text = (value: unknown) => (typeof value === 'string' ? value : undefined)

export async function WelcomeDashboard({ payload, user, permissions }: ServerProps) {
  // admin.hidden can be a boolean or a ({ user }) => boolean
  const hidden = (h: unknown) => (typeof h === 'function' ? Boolean(h({ user })) : Boolean(h))
  const adminRoute = payload.config.routes.admin
  const groups = new Map<string, Tool[]>()
  const add = (group: unknown, tool: Tool) => {
    const name = text(group) ?? 'Outros'
    groups.set(name, [...(groups.get(name) ?? []), tool])
  }

  // Only what this user can see and read — keeps the dashboard right once roles exist
  const collections = payload.config.collections.filter(
    (c) => !hidden(c.admin.hidden) && permissions?.collections?.[c.slug]?.read,
  )
  const counts = await Promise.all(
    collections.map((c) => payload.count({ collection: c.slug, user, overrideAccess: false }).then((r) => r.totalDocs)),
  )
  collections.forEach((c, i) => add(c.admin.group, {
    slug:        c.slug,
    title:       text(c.labels.plural) ?? c.slug,
    description: text(c.admin.description),
    href:        `${adminRoute}/collections/${c.slug}`,
    count:       counts[i],
  }))

  payload.config.globals
    .filter((g) => !hidden(g.admin.hidden) && permissions?.globals?.[g.slug]?.read)
    .forEach((g) => add(g.admin.group, {
      slug:        g.slug,
      title:       text(g.label) ?? g.slug,
      description: text(g.admin.description),
      href:        `${adminRoute}/globals/${g.slug}`,
    }))

  const firstName = text(user?.name)?.split(' ')[0]

  return (
    <section className={styles.welcome}>
      <header className={styles.welcome__header}>
        <div>
          <p className={styles.welcome__eyebrow}>{firstName ? `Olá, ${firstName}` : 'Painel'}</p>
          <h1 className={styles.welcome__heading}>Bem-vindo à <em>Lyda.</em></h1>
          <p className={styles.welcome__lead}>
            Tudo o que move o site num lugar só. As alterações são publicadas na hora, exceto o que estiver em Rascunho.
          </p>
        </div>
        <a href="/" target="_blank" rel="noopener" className={styles.welcome__site}>
          Ver site <ArrowUpRight weight="bold" size={16} />
        </a>
      </header>

      {[...groups].map(([group, tools]) => (
        <div key={group} className={styles.group}>
          <h2 className={styles.group__title}>{group}</h2>
          <div className={styles.group__grid}>
            {tools.map((tool) => {
              const IconComponent = icons[tool.slug] ?? Cube
              return (
                <a key={tool.href} href={tool.href} className={styles.card}>
                  <span className={styles.card__top}>
                    <IconComponent weight="bold" size={26} className={styles.card__icon} />
                    {tool.count !== undefined && (
                      <span className={styles.card__count}>{tool.count} {tool.count === 1 ? 'item' : 'itens'}</span>
                    )}
                  </span>
                  <span className={styles.card__title}>{tool.title}</span>
                  {tool.description && <span className={styles.card__desc}>{tool.description}</span>}
                </a>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}
