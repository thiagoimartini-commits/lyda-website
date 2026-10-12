import type { Metadata } from 'next'
import { Instrument_Serif, Outfit } from 'next/font/google'
import '@/styles/globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { cn } from '@/lib/utils'

const serif = Instrument_Serif({
  subsets:  ['latin'],
  weight:   '400',
  variable: '--font-instrument-serif',
  display:  'swap',
})

const sans = Outfit({
  subsets:  ['latin'],
  variable: '--font-outfit',
  display:  'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lydabr.com'),
  title: {
    default:  'Lyda — Bikes elétricas na Grande Florianópolis',
    template: '%s — Lyda',
  },
  description:
    'Bikes elétricas que dispensam CNH: fuja do trânsito, chegue na praia sem procurar vaga. 1000W, test-drive gratuito e lojas em Florianópolis, Palhoça e São José.',
  openGraph: {
    type:     'website',
    locale:   'pt_BR',
    siteName: 'Lyda',
    images:   ['/images/bike-v8-pro.webp'],
  },
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light" className={cn(serif.variable, sans.variable)}>
      <body>
        {/* ScrollSmoother wrapper/content (created in PageMotion). Without JS or with reduced motion
            these are plain divs and the page scrolls natively. */}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <Nav />
            <main id="topo">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
