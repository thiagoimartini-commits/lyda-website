import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "address" SET DEFAULT 'Florianópolis · Pedra Branca (Palhoça) · Areias (São José) — SC';
  ALTER TABLE "site_settings" ALTER COLUMN "social_instagram" SET DEFAULT 'https://www.instagram.com/lyda.floripa/';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "address" SET DEFAULT 'Porto Alegre, RS';
  ALTER TABLE "site_settings" ALTER COLUMN "social_instagram" SET DEFAULT 'https://www.instagram.com/lyda.poa/';`)
}
