'use server'
import { getPayload } from 'payload'
import config from '@payload-config'

type Field = 'name' | 'email' | 'phone' | 'model'

export interface LeadFormState {
  status:   'idle' | 'success' | 'error'
  message?: string
  errors?:  Partial<Record<Field, string>>
  values?:  Partial<Record<Field, string>>   // echoed back so React's post-action form reset keeps what was typed
}

const MODELS = ['V8 Pro', 'V9', 'Ainda não sei']
const field = (data: FormData, key: string, max: number) => String(data.get(key) ?? '').trim().slice(0, max)

export async function submitLead(_prev: LeadFormState, data: FormData): Promise<LeadFormState> {
  // Honeypot — bots fill every field; pretend success
  if (field(data, 'company', 100)) return { status: 'success' }

  const name  = field(data, 'name', 120)
  const email = field(data, 'email', 160).toLowerCase()
  const phone = field(data, 'phone', 30)
  const model = field(data, 'model', 30)

  const errors: LeadFormState['errors'] = {}
  if (name.length < 2)                               errors.name  = 'Conta pra gente seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))     errors.email = 'Confere o e-mail?'
  if (phone.replace(/\D/g, '').length < 10)          errors.phone = 'Informe um WhatsApp com DDD.'
  if (!MODELS.includes(model))                       errors.model = 'Escolha um modelo.'
  const values = { name, email, phone, model }
  if (Object.keys(errors).length) return { status: 'error', errors, values }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'form-submissions',
      data: { formName: 'Quero minha Lyda', name, email, phone, data: { modelo: model }, status: 'new' },
    })
    return { status: 'success', message: 'Recebemos! Em breve a gente te chama no WhatsApp.' }
  } catch (err) {
    console.error('Form submission error:', err)
    return { status: 'error', message: 'Algo deu errado. Tenta de novo ou chama a gente no WhatsApp.', values }
  }
}
