# Painel administrativo (Payload) — DESATIVADO

Desativado a pedido do cliente em 2026-10-12. O código fica guardado, mas fora do ar:
pastas com `_` no início não entram no roteamento do Next, então `/admin` e `/api/*` não existem.

Nada foi apagado: config e coleções seguem em `payload/`, e o banco Neon (`main`) está intacto.

## Para reativar
1. Renomear esta pasta de volta para `app/(payload)`.
2. `npm run build` e deploy.
3. Criar o primeiro usuário em `/admin` imediatamente (o banco de produção não tem usuários).
