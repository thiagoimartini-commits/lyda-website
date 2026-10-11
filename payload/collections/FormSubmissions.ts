import type { CollectionConfig } from 'payload'

export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Lead', plural: 'Leads' },
  admin: {
    hidden: true, // ponytail: site no longer collects leads (contact is WhatsApp-only); tables kept, nothing deleted
    useAsTitle: 'name',
    group: 'Formulários & Leads',
    description: 'Todos os envios de formulário do site. Use o Status para acompanhar cada lead.',
    defaultColumns: ['name', 'phone', 'email', 'formName', 'status', 'submittedAt'],
  },
  access: { delete: () => false },
  fields: [
    { name: 'formName',    label: 'Formulário', type: 'text',  required: true },
    { name: 'name',        label: 'Nome',       type: 'text' },
    { name: 'email',       label: 'E-mail',     type: 'email', required: true },
    { name: 'phone',       label: 'WhatsApp',   type: 'text' },
    { name: 'message',     label: 'Mensagem',   type: 'textarea' },
    { name: 'data',        label: 'Dados extras', type: 'json', admin: { description: 'Campos adicionais do formulário (ex.: modelo de interesse).' } },
    { name: 'submittedAt', label: 'Enviado em', type: 'date', defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar' } },
    {
      name: 'status', label: 'Status', type: 'select', required: true, defaultValue: 'new',
      admin: { position: 'sidebar', description: 'Acompanhe o lead pelo funil.' },
      options: [
        { label: '🆕 Novo',           value: 'new' },
        { label: '👀 Em análise',     value: 'reviewing' },
        { label: '📞 Contatado',      value: 'contacted' },
        { label: '💬 Em negociação',  value: 'in-progress' },
        { label: '✅ Convertido',     value: 'converted' },
        { label: '❌ Encerrado',      value: 'closed' },
      ],
    },
    { name: 'assignedTo',       label: 'Responsável',      type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'notes',            label: 'Notas internas',   type: 'textarea', admin: { position: 'sidebar', description: 'Não visível para o cliente.' } },
    { name: 'notificationSent', label: 'Notificação enviada', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', readOnly: true } },
  ],
}
