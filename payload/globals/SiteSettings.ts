import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configurações do Site',
  admin: {
    group: 'Conteúdo do Site',
    description: 'Informações globais do site. Alterações afetam o site inteiro.',
  },
  fields: [
    { name: 'siteName',     label: 'Nome do site', type: 'text',  defaultValue: 'Lyda' },
    { name: 'siteTagline',  label: 'Slogan',       type: 'text',  defaultValue: 'A cidade é sua pista.' },
    { name: 'contactEmail', label: 'E-mail de contato', type: 'email', defaultValue: 'contato@lydabr.com' },
    { name: 'phone',        label: 'WhatsApp',     type: 'text',  defaultValue: '+55 51 99011-4454' },
    { name: 'address',      label: 'Endereço',     type: 'textarea', defaultValue: 'Florianópolis · Pedra Branca (Palhoça) · Areias (São José) — SC' },
    { name: 'logo',         label: 'Logo',         type: 'upload', relationTo: 'media' },
    {
      name: 'social', type: 'group', label: 'Redes sociais',
      fields: [
        { name: 'instagram', type: 'text', defaultValue: 'https://www.instagram.com/lyda.floripa/' },
        { name: 'linkedin',  type: 'text' },
        { name: 'twitter',   type: 'text' },
        { name: 'facebook',  type: 'text' },
        { name: 'youtube',   type: 'text' },
      ],
    },
  ],
}
