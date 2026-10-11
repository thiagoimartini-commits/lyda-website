import type { CollectionConfig } from 'payload'

export const NotificationRecipients: CollectionConfig = {
  slug: 'notification-recipients',
  labels: { singular: 'Destinatário', plural: 'Notificações' },
  admin: {
    hidden: true, // ponytail: site no longer collects leads (contact is WhatsApp-only); tables kept, nothing deleted
    useAsTitle: 'email',
    group: 'Formulários & Leads',
    description: 'Quem recebe alerta por e-mail a cada novo lead. Desative para pausar sem excluir.',
    defaultColumns: ['name', 'email', 'active'],
  },
  fields: [
    { name: 'name',   label: 'Nome',   type: 'text',     required: true },
    { name: 'email',  label: 'E-mail', type: 'email',    required: true, unique: true },
    { name: 'active', label: 'Ativo',  type: 'checkbox', defaultValue: true },
    { name: 'notes',  label: 'Observações', type: 'text', admin: { description: 'ex.: "Vendas", "Contato reserva"' } },
  ],
}
