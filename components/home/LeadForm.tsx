'use client'
import { useActionState } from 'react'
import { submitLead, type LeadFormState } from '@/app/actions/submitForm'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import s from './LeadForm.module.css'

export function LeadForm({ models }: { models: string[] }) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(submitLead, { status: 'idle' })

  if (state.status === 'success') {
    return <p className={s.form_message} role="status">{state.message ?? 'Recebemos! Em breve a gente te chama.'}</p>
  }

  return (
    <form action={action} className={s.form} noValidate>
      <Input id="lead-name" name="name" label="Nome" autoComplete="name" required defaultValue={state.values?.name} error={state.errors?.name} />
      <Input id="lead-phone" name="phone" label="WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(51) 99999-9999" required defaultValue={state.values?.phone} error={state.errors?.phone} />
      <Input id="lead-email" name="email" label="E-mail" type="email" autoComplete="email" required defaultValue={state.values?.email} error={state.errors?.email} />
      <Select id="lead-model" name="model" label="Modelo de interesse" key={state.values?.model} defaultValue={state.values?.model ?? ''} required error={state.errors?.model}>
        <option value="" disabled>Escolha um modelo</option>
        {[...models, 'Ainda não sei'].map((m) => <option key={m} value={m}>{m}</option>)}
      </Select>

      {/* Honeypot — hidden from people, filled by bots */}
      <div className="u-visually-hidden" aria-hidden="true">
        <label htmlFor="lead-company">Empresa</label>
        <input id="lead-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && <p className={s.form_error} role="alert">{state.message}</p>}

      <Button type="submit" size="lg" isLoading={pending} className={s.form_submit}>Quero minha Lyda</Button>
    </form>
  )
}
