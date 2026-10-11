import { cn } from '@/lib/utils'
import styles from './Section.module.css'

export type Theme = 'light' | 'dark' | 'brand' | 'light-brand' | 'dark-brand'
type Spacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

interface SectionProps {
  children: React.ReactNode
  theme?: Theme
  spacing?: Spacing
  id?: string
  className?: string
}

export function Section({ children, theme = 'light', spacing = 'md', id, className }: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={cn(styles.section, styles[`section_${spacing}`], className)}
    >
      {children}
    </section>
  )
}
