import { Logo } from '@/components/ui/Logo'
import styles from './Brand.module.css'

/** Login / first-user screens (admin.components.graphics.Logo) */
export function BrandLogo() {
  return <Logo className={styles.brand__logo} />
}

/** Top-left of the admin header (admin.components.graphics.Icon). Payload gives it an 18px square,
 *  so it's the wordmark's "L" alone — same path as components/ui/Logo.tsx, cropped viewBox. */
export function BrandIcon() {
  return (
    <svg className={styles.brand__icon} viewBox="169 120 168 160" fill="currentColor" aria-hidden="true">
      <path d="m234.85,239.96h101.5l-12.01,39.23h-154.7l41.43-134.85-15.45-23.54h75.76l-36.53,119.16Z" />
    </svg>
  )
}
