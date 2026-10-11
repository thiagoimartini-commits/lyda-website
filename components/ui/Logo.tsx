interface LogoProps {
  className?: string
  title?: string
}

/** LYDA wordmark — fills with currentColor so it follows the section's theme. Empty title = decorative. */
export function Logo({ className, title = 'Lyda' }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="169 120 742 160"
      fill="currentColor"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <path d="m234.85,239.96h101.5l-12.01,39.23h-154.7l41.43-134.85-15.45-23.54h75.76l-36.53,119.16Z" />
      <path d="m505.82,172.05l-71.84,54.43-16.18,52.71h-53.2l16.18-52.71-38.25-54.43,8.58-27.7-15.45-23.54h75.76l-9.32,30.4,19.61,29.18,37.27-29.18,9.32-30.4h53.2l-15.69,51.24Z" />
      <path d="m545.54,144.35l-15.45-23.54h185.84l-33.83,110.57-63.75,47.81h-114.25l41.43-134.85Zm48.3,15.94l-24.52,79.68h28.44l37.27-29.42,15.69-50.26h-56.88Z" />
      <path d="m861.82,279.19h-53.2l15.45-50.75h-56.88l-15.45,50.75h-53.2l41.43-134.85-15.45-23.54h185.84l-48.54,158.38Zm-82.38-89.98h56.88l8.83-28.93h-56.88l-8.83,28.93Z" />
    </svg>
  )
}
