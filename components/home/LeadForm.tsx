'use client'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { whatsappUrl } from '@/lib/site'
import s from './LeadForm.module.css'

const UNDECIDED = 'Ainda não sei'

// ponytail: no backend — the form only composes a WhatsApp message; nothing is stored
export function LeadForm({ models }: { models: string[] }) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data  = new FormData(e.currentTarget)
    const name  = String(data.get('name')).trim()
    const phone = String(data.get('phone')).trim()
    const model = String(data.get('model'))

    const interest = model === UNDECIDED
      ? 'Ainda não sei qual modelo escolher.'
      : `Tenho interesse na Lyda ${model}.`
    window.open(whatsappUrl(`Olá! Meu nome é ${name}. ${interest} Meu WhatsApp: ${phone}.`), '_blank', 'noopener')
  }

  return (
    <form onSubmit={handleSubmit} className={s.form}>
      <Input id="lead-name" name="name" label="Nome" autoComplete="name" required minLength={2} />
      <Input
        id="lead-phone" name="phone" label="WhatsApp" type="tel" inputMode="tel" autoComplete="tel"
        placeholder="(48) 99999-9999" required pattern="\D*(\d\D*){10,}" title="Informe um WhatsApp com DDD."
      />
      <Select id="lead-model" name="model" label="Modelo de interesse" defaultValue="" required>
        <option value="" disabled>Escolha um modelo</option>
        {[...models, UNDECIDED].map((m) => <option key={m} value={m}>{m}</option>)}
      </Select>

      <Button type="submit" size="lg" className={s.form_submit}>Quero minha Lyda</Button>
    </form>
  )
}
