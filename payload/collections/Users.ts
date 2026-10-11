import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Usuário', plural: 'Usuários' },
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
    description: 'Pessoas com acesso ao painel administrativo.',
    defaultColumns: ['name', 'email', 'updatedAt'],
  },
  fields: [
    { name: 'name', label: 'Nome', type: 'text' },
  ],
}
