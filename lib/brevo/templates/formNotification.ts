// E-mail HTML needs inline styles + hex — exempt from site tokens (like Payload admin).
// Brand: Black #18181A · Yellow #F5C849 · Off White #F0EEE7

export interface FormNotificationData {
  formName:       string
  submitterName:  string
  submitterEmail: string
  phone?:         string
  message?:       string
  extraFields?:   Record<string, unknown>
  adminUrl:       string
}

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const row = (label: string, value: string) =>
  `<tr><td style="padding:8px 0;font-weight:600;width:140px;color:#18181A;vertical-align:top">${label}</td><td style="padding:8px 0;color:#4E4D4A;line-height:1.6">${value}</td></tr>`

export function formNotificationHtml(d: FormNotificationData): string {
  const extra = Object.entries(d.extraFields ?? {}).map(([k, v]) => row(esc(k), esc(v))).join('')

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#18181A;max-width:600px;margin:0 auto">
      <div style="background-color:#18181A;padding:24px;border-radius:12px 12px 0 0">
        <p style="color:#F5C849;margin:0;font-size:12px;font-weight:700;letter-spacing:2px">LYDA</p>
        <h1 style="color:#F0EEE7;margin:8px 0 0;font-size:22px">Novo lead no site</h1>
        <p style="color:#A9A7A1;margin:4px 0 0;font-size:14px">${esc(d.formName)}</p>
      </div>
      <div style="background:#F0EEE7;padding:24px;border:1px solid #D2CFC5;border-top:none;border-radius:0 0 12px 12px">
        <table style="width:100%;border-collapse:collapse">
          ${row('Nome', esc(d.submitterName))}
          ${row('E-mail', `<a href="mailto:${esc(d.submitterEmail)}" style="color:#18181A">${esc(d.submitterEmail)}</a>`)}
          ${d.phone ? row('WhatsApp', esc(d.phone)) : ''}
          ${d.message ? row('Mensagem', esc(d.message)) : ''}
          ${extra}
        </table>
        <div style="margin-top:24px">
          <a href="${esc(d.adminUrl)}" style="display:inline-block;background:#18181A;color:#F0EEE7;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px">
            Ver no painel →
          </a>
        </div>
      </div>
      <p style="padding:16px 24px;font-size:12px;color:#75736E">
        Notificação automática. Responda este e-mail para falar direto com ${esc(d.submitterName)}.
      </p>
    </div>
  `
}
