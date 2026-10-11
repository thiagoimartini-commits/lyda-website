import styles from './LoginIntro.module.css'

/** Heading above the login form (admin.components.beforeLogin) */
export function LoginIntro() {
  return (
    <div className={styles.intro}>
      <p className={styles.intro__eyebrow}>Painel administrativo</p>
      <h1 className={styles.intro__heading}>Bem-vindo de volta à <em>Lyda.</em></h1>
      <p className={styles.intro__lead}>Entre com seu e-mail e senha para gerenciar o site.</p>
    </div>
  )
}
