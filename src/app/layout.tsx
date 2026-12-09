import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { BRAND } from '@/lib/i18n'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${BRAND.name} · ${BRAND.subtitle}`,
  description:
    'Reale Energiekosten und CO₂ pro 100 km: ein gemessener Plug-in-Hybrid im Vergleich mit Elektroautos und Plug-in-Hybriden. Schweizer Preise.',
  applicationName: BRAND.name,
  openGraph: {
    title: `${BRAND.name} · ${BRAND.subtitle}`,
    description: 'Reale Energiekosten und CO₂ pro 100 km, Schweizer Preise.',
    siteName: BRAND.name,
    locale: 'de_CH',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
