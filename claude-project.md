# Lyda — overrides de marca

Rede de lojas de bikes elétricas na Grande Florianópolis (SC). Site institucional; contato só por WhatsApp
(o formulário da seção Contato monta a mensagem e abre o wa.me — nada é salvo, sem Brevo).

## Paleta (atualizada 2026-10-08 — a marca abandonou Neon Surge, Ignite Orange e Daintree)
| Nome      | Hex     | Token          |
|-----------|---------|----------------|
| Amarelo   | #F5C849 | `--brand-500` (amostrado do avatar do Instagram) |
| Off White | #F0EEE7 | `--neutral-50` |
| Black     | #18181A | `--neutral-900` |

**Regra do cliente: o site é preto e branco; amarelo só como detalhe** (palavra em itálico e ícones
sobre fundo preto, hover do botão, a faixa do marquee). Nunca grandes áreas amarelas, nunca texto
amarelo sobre fundo claro. No tema `light` o acento é cinza (`--neutral-500`).

Temas: `dark` = preto + acento amarelo, botão off-white · `light` = off-white + acento cinza, botão preto ·
`brand` = fundo amarelo (só a faixa do marquee) · `light-brand` = amarelo bem claro (sem uso hoje) ·
`dark-brand` = preto com botão amarelo.

## Tipografia (aprovado 2026-10-08)
- Títulos display → h4: **Instrument Serif** (peso único 400), palavra de destaque em `<em>` itálico + `--heading-accent`
- h5, h6 e corpo: **Outfit**
- Token extra aprovado: `--secondary-family` (serif). Bundles display–h4 usam `--weight-regular`.

## Marca
- Logo: `components/ui/Logo.tsx` (SVG inline, `currentColor`, viewBox recortado). Originais em
  `~/Library/Mobile Documents/com~apple~CloudDocs/LYDA/Logotipo/SVG`.
- Moodboard (Recursos/F*.png) é referência de outra marca (CircleSide) — só inspiração, nunca usar as fotos.
- Botões em pílula (`--radius-full`).
- Passaporte Digital: removido do site a pedido do cliente.

## Lojas (`lib/site.ts → stores`)
| Loja | Cidade | Instagram | WhatsApp |
|------|--------|-----------|----------|
| Lyda Florianópolis | Florianópolis | @lyda.floripa | 48 99664-6193 (bio do perfil) |
| Lyda Pedra Branca  | Palhoça       | @lyda.pb      | **pendente** — usando 51 99011-4454 |
| Lyda Areias        | São José      | @lydaeletrica | **pendente** — usando 51 99011-4454 |

Fonte das cidades: legendas dos posts ("Lyda Pedra Branca", "Lyda Areias"). Fotos em `public/images/lojas/`
vieram do Instagram (máx. ~640px) — trocar por fotos próprias das lojas.
O número geral `site.whatsapp` (51 — RS) veio do site antigo; confirmar qual usar.

## Infra
- Neon: projeto `lyda-website` (`misty-wildflower-34214056`, aws-sa-east-1). Branch `main` = produção (só na Vercel);
  branch `dev` (`br-empty-pine-b62rru17`, criado 2026-10-11) = `.env.local`. Usuário de teste do admin só no `dev` (credenciais no `.env.local`).
- Payload: `push: false`; schema só via migrações (`payload/migrations`), produção aplica no boot (`prodMigrations`).

## Admin (Payload)
- Visual da marca em `app/(payload)/custom.css` (paleta quente, Outfit + Instrument Serif, botões em pílula, login com foto).
- Dashboard (`payload/components/WelcomeDashboard.tsx`) se monta a partir do config: coleção/global nova aparece sozinha.
  Ícone próprio = slug no mapa `icons` + linha `#nav-<slug>` no custom.css (senão usa o cubo).
- `Leads` e `Notificações` estão `hidden` (site não coleta lead); tabelas mantidas.
- Uploads de Mídia em produção dependem do R2 (vars vazias hoje).
