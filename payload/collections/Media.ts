import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Mídia', plural: 'Mídia' },
  access: { read: () => true },
  admin: {
    useAsTitle: 'alt',
    group: 'Conteúdo do Site',
    description: 'Imagens e arquivos enviados — armazenados no Cloudflare R2.',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  upload: { mimeTypes: ['image/*', 'application/pdf', 'video/*'] },
  fields: [
    { name: 'alt',     label: 'Texto alternativo', type: 'text', required: true },
    { name: 'caption', label: 'Legenda',           type: 'text' },
  ],
}
