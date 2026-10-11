// ponytail: hardcoded contact data; move to Payload `site-settings` when the client needs to edit it
export const site = {
  whatsapp:  '5551990114454', // TODO: confirmar — DDD 51 (RS) herdado do site antigo; as lojas são em SC
  email:     'contato@lydabr.com',
  instagram: 'https://www.instagram.com/lyda.floripa/',
  region:    'Grande Florianópolis, SC',
}

export const whatsappUrl = (text = 'Olá, tenho interesse em uma bike Lyda!', number = site.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`

export const stores = [
  {
    name:        'Lyda Florianópolis',
    city:        'Florianópolis',
    instagram:   'lyda.floripa',
    whatsapp:    '5548996646193',
    image:       '/images/lojas/floripa.webp',
    description: 'Bikes elétricas que dispensam CNH. Vem fazer seu test-drive e escolher o modelo que combina com o seu ritmo.',
  },
  {
    name:        'Lyda Pedra Branca',
    city:        'Palhoça',
    instagram:   'lyda.pb',
    whatsapp:    site.whatsapp, // TODO: número da loja
    image:       '/images/lojas/pedra-branca.webp',
    description: 'Mais de 1.000 bikes vendidas e oficina especializada pra cuidar da sua elétrica depois da compra.',
  },
  {
    name:        'Lyda Areias',
    city:        'São José',
    instagram:   'lydaeletrica',
    whatsapp:    site.whatsapp, // TODO: número da loja
    image:       '/images/lojas/areias.webp',
    description: 'Bikes e scooters elétricas com test-drive gratuito. Passa aqui pra conhecer de perto.',
  },
]

export const navLinks = [
  { label: 'Bikes',        href: '#bikes' },
  { label: 'Por que Lyda', href: '#porque-lyda' },
  { label: 'Visão',        href: '#visao' },
  { label: 'Lojas',        href: '#lojas' },
]
