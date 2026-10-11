# Lyda — site

Next.js 16 (App Router) · CSS Modules + tokens (`styles/globals.css`) · GSAP · Payload CMS 3 · Neon · Brevo · Cloudflare R2 · Vercel.

```bash
npm install
cp .env.example .env.local   # preencher
npm run migrate              # aplica migrações no Neon
npm run dev                  # http://localhost:3000 · painel em /admin
```

- Mudou schema do Payload? `npm run migrate:create <nome>` → `npm run migrate` (produção roda as migrações no boot via `prodMigrations`).
- Mudou `admin.components`? `npm run generate:importmap`.
- Marca, paleta e tipografia: `claude-project.md`. Sessões: `docs/`.
