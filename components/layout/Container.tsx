import { cn } from '@/lib/utils'
import styles from './Container.module.css'

interface ContainerProps {
  children: React.ReactNode
  size?: 'sm' | 'main' | 'full'
  className?: string
}

export function Container({ children, size = 'main', className }: ContainerProps) {
  return (
    <div className={cn(styles.container, styles[`container_${size}`], className)}>
      {children}
    </div>
  )
}
