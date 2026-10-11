import { SquaresFour } from '@phosphor-icons/react/dist/ssr'
import styles from './DashboardNavLink.module.css'

export function DashboardNavLink() {
  return (
    // Plain <a> by design (admin standard) — full reload into Payload's own router
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/admin" className={styles.dashboardLink}>
      <SquaresFour weight="bold" size={22} className={styles.dashboardLink__icon} />
      <span>Painel</span>
    </a>
  )
}
