import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { pt } from '@payloadcms/translations/languages/pt'
import sharp from 'sharp'

import { FormSubmissions }        from './collections/FormSubmissions'
import { NotificationRecipients } from './collections/NotificationRecipients'
import { Posts }                  from './collections/Posts'
import { Media }                  from './collections/Media'
import { Users }                  from './collections/Users'
import { SiteSettings }           from './globals/SiteSettings'
import { migrations }             from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const r2Enabled = Boolean(
  process.env.R2_BUCKET && process.env.R2_ENDPOINT &&
  process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY
)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname, '..') },
    meta: {
      titleSuffix: ' — Lyda',
      icons: [{ rel: 'icon', url: '/favicon.ico' }],
    },
    components: {
      graphics: {
        Logo: '@/payload/components/Brand#BrandLogo',
        Icon: '@/payload/components/Brand#BrandIcon',
      },
      beforeLogin:     ['@/payload/components/LoginIntro#LoginIntro'],
      beforeNavLinks:  ['@/payload/components/DashboardNavLink#DashboardNavLink'],
      beforeDashboard: ['@/payload/components/WelcomeDashboard#WelcomeDashboard'],
    },
    dashboard: { widgets: [], defaultLayout: [] },
  },
  i18n: { supportedLanguages: { pt }, fallbackLanguage: 'pt' },
  // Array order = sidebar order within each group
  collections: [FormSubmissions, NotificationRecipients, Posts, Media, Users],
  globals:     [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schema changes go through migrations (payload migrate:create → migrate); prod runs them on boot
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  sharp,
  plugins: r2Enabled
    ? [
        s3Storage({
          clientUploads: true,
          collections: {
            media: {
              disablePayloadAccessControl: true,
              generateFileURL: ({ filename }) => `${process.env.R2_PUBLIC_URL ?? ''}/${filename}`,
            },
          },
          bucket: process.env.R2_BUCKET!,
          config: {
            endpoint:       process.env.R2_ENDPOINT,
            region:         'auto',
            forcePathStyle: true,
            credentials: {
              accessKeyId:     process.env.R2_ACCESS_KEY_ID ?? '',
              secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? '',
            },
          },
        }),
      ]
    : [], // no R2 env vars → local-disk uploads (dev only)
})
