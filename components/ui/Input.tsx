import { cn } from '@/lib/utils'
import styles from './Input.module.css'

interface FieldProps {
  label: string
  error?: string
}

export function Input({ label, error, className, id, ...props }: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={styles.field}>
      <label className={styles.field_label} htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={!!error || undefined}
        className={cn(styles.field_input, error && styles.field_input_error, className)}
        {...props}
      />
      {error && <span className={styles.field_error}>{error}</span>}
    </div>
  )
}

export function Select({ label, error, className, id, children, ...props }: FieldProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={styles.field}>
      <label className={styles.field_label} htmlFor={id}>{label}</label>
      <select
        id={id}
        aria-invalid={!!error || undefined}
        className={cn(styles.field_input, error && styles.field_input_error, className)}
        {...props}
      >
        {children}
      </select>
      {error && <span className={styles.field_error}>{error}</span>}
    </div>
  )
}
