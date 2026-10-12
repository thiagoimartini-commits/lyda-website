/* Payload admin root layout — structure follows Payload's generated template. */
import config from '@payload-config'
import { Instrument_Serif, Outfit } from 'next/font/google'
import '@payloadcms/next/css' // Payload base styles FIRST
import './custom.css'         // overrides SECOND
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { importMap } from './admin/importMap.js'
import { cn } from '@/lib/utils'

// Same fonts as the site; custom.css maps them onto Payload's --font-body / --font-serif
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-instrument-serif', display: 'swap' })
const sans  = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' })

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}

// Payload's admin is request-time by nature (auth cookies, per-user data).
// ponytail: Payload's RootLayout/NotFound still call new Date() during dev validation — upstream, dev-overlay only.
export const instant = false

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
      htmlProps={{ className: cn(serif.variable, sans.variable) }}
    >
      {children}
    </RootLayout>
  )
}
