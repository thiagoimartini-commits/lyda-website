import { getBrevo } from '@/lib/brevo'

interface SendEmailOptions {
  to:          { email: string; name?: string }[]
  subject:     string
  htmlContent: string
  replyTo?:    { email: string; name?: string }
}

/** Returns false (and logs) when Brevo isn't configured, so callers can skip gracefully. */
export async function sendEmail({ to, subject, htmlContent, replyTo }: SendEmailOptions): Promise<boolean> {
  const brevo = getBrevo()
  if (!brevo || !process.env.BREVO_SENDER_EMAIL) {
    console.warn('[brevo] BREVO_API_KEY / BREVO_SENDER_EMAIL not set — e-mail skipped:', subject)
    return false
  }
  await brevo.transactionalEmails.sendTransacEmail({
    sender: { name: process.env.BREVO_SENDER_NAME || 'Lyda', email: process.env.BREVO_SENDER_EMAIL },
    to,
    subject,
    htmlContent,
    ...(replyTo && { replyTo }),
  })
  return true
}
