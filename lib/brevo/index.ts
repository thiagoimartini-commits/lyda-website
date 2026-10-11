import { BrevoClient } from '@getbrevo/brevo'

// Lazily created so builds and local dev work without BREVO_API_KEY
let client: BrevoClient | null = null

export function getBrevo(): BrevoClient | null {
  if (!process.env.BREVO_API_KEY) return null
  client ??= new BrevoClient({ apiKey: process.env.BREVO_API_KEY })
  return client
}
