import { cn } from '@/lib/utils'
import styles from './Heading.module.css'

type HeadingTag  = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?:        HeadingTag
  size?:      HeadingSize
  accent?:    boolean       // renders in --heading-accent color
}

/** Semantic tag decoupled from visual size. Wrap a word in <em> for the accent color. */
export function Heading({ as: Tag = 'h2', size = 'h2', accent, children, className, ...props }: HeadingProps) {
  return (
    <Tag className={cn(styles.heading, styles[`heading_${size}`], accent && styles.heading_accent, className)} {...props}>
      {children}
    </Tag>
  )
}
