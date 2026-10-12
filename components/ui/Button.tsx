import { cn } from '@/lib/utils'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
type ButtonSize    = 'sm' | 'md' | 'lg'

interface CommonProps {
  variant?:   ButtonVariant
  size?:      ButtonSize
  isLoading?: boolean
}

type ButtonProps = CommonProps & (
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
)

/** Renders <a> when `href` is set (external links open in a new tab), otherwise <button>. */
export function Button({
  variant   = 'primary',
  size      = 'md',
  isLoading,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(styles.btn, styles[`btn_${variant}`], styles[`btn_${size}`], className)
  const content = isLoading ? <span className={styles.btn_spinner} aria-hidden="true" /> : children

  if (props.href !== undefined) {
    const external = /^(https?:|mailto:|tel:)/.test(props.href)
    return (
      <a
        className={classes}
        data-btn
        {...(external && !props.href.startsWith('mailto:') && { target: '_blank', rel: 'noopener noreferrer' })}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    )
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={classes} data-btn {...buttonProps} disabled={isLoading || buttonProps.disabled}>
      {content}
    </button>
  )
}
