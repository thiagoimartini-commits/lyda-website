import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Blog' },
  admin: {
    useAsTitle: 'title',
    group: 'Conteúdo do Site',
    description: 'Artigos do blog. Use Rascunho para salvar sem publicar.',
    defaultColumns: ['title', 'status', 'author', 'publishedAt'],
  },
  fields: [
    { name: 'title',       label: 'Título',       type: 'text',     required: true },
    { name: 'slug',        label: 'Slug',         type: 'text',     required: true, unique: true },
    { name: 'excerpt',     label: 'Resumo',       type: 'textarea' },
    { name: 'coverImage',  label: 'Imagem de capa', type: 'upload', relationTo: 'media' },
    { name: 'content',     label: 'Conteúdo',     type: 'richText' },
    { name: 'author',      label: 'Autor',        type: 'relationship', relationTo: 'users' },
    { name: 'publishedAt', label: 'Publicado em', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    {
      name: 'status', label: 'Status', type: 'select', required: true, defaultValue: 'draft',
      admin: { position: 'sidebar' },
      options: [
        { label: '📝 Rascunho',  value: 'draft' },
        { label: '✅ Publicado', value: 'published' },
        { label: '🗄️ Arquivado', value: 'archived' },
      ],
    },
    {
      name: 'seo', label: 'SEO', type: 'group', admin: { position: 'sidebar' },
      fields: [
        { name: 'metaTitle',       label: 'Meta título',    type: 'text' },
        { name: 'metaDescription', label: 'Meta descrição', type: 'textarea' },
        { name: 'ogImage',         label: 'Imagem OG',      type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
