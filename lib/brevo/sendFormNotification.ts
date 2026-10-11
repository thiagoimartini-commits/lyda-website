import type { Payload } from 'payload'
import { sendEmail } from '@/lib/brevo/send'
import { formNotificationHtml, type FormNotificationData } from '@/lib/brevo/templates/formNotification'

type NotificationPayload = Omit<FormNotificationData, 'adminUrl'> & { submissionId: string }

/** Sends the lead to every active notification recipient. Returns true if at least one e-mail went out. */
export async function sendFormNotification(payload: Payload, data: NotificationPayload): Promise<boolean> {
  const { docs: recipients } = await payload.find({
    collection: 'notification-recipients',
    where: { active: { equals: true } },
    limit: 50,
    depth: 0,
  })
  if (!recipients.length) return false

  const adminUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/admin/collections/form-submissions/${data.submissionId}`

  const results = await Promise.all(
    recipients.map((r) =>
      sendEmail({
        to:          [{ email: r.email, name: r.name }],
        subject:     `Novo lead: ${data.formName} — ${data.submitterName}`,
        htmlContent: formNotificationHtml({ ...data, adminUrl }),
        replyTo:     { email: data.submitterEmail, name: data.submitterName },
      })
    )
  )
  return results.some(Boolean)
}
