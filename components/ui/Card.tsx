import { cn } from '@/lib/utils'
import styles from './Card.module.css'

export function Card({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(styles.card, className)} {...props}>{children}</div>
}
