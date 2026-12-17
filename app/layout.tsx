import type { Metadata, Viewport } from 'next'
import { Lato, Poppins } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/lib/language-context'
import { SkipToContent } from '@/components/skip-to-content'
import 'flag-icons/css/flag-icons.min.css'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

const jost = localFont({
  src: [
    { path: '../public/images/fuentes/jost-latin-400-normal.ttf', weight: '400', style: 'normal' },
    { path: '../public/images/fuentes/jost-latin-500-normal.ttf', weight: '500', style: 'normal' },
    { path: '../public/images/fuentes/jost-latin-600-normal.ttf', weight: '600', style: 'normal' },
    { path: '../public/images/fuentes/jost-latin-700-normal.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-jost',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const FAREWELL_TITLE = 'Gracias por estos años | MediaLab Ingeniería'
const FAREWELL_DESC = 'Gracias por haber confiado en nosotros durante estos años.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://medialab.design'),
  title: {
    default: FAREWELL_TITLE,
    template: '%s | MediaLab Ingeniería',
  },
  description: FAREWELL_DESC,
  applicationName: 'MediaLab Ingeniería',
  // Se conserva para seguir usando Search Console (p. ej. solicitar retiro de URLs).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
    },
  },
  openGraph: {
    title: FAREWELL_TITLE,
    description: FAREWELL_DESC,
    url: 'https://medialab.design',
    siteName: 'MediaLab Ingeniería',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: FAREWELL_TITLE,
    description: FAREWELL_DESC,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  // Sin manifest global: la PWA instalable es solo el Centro de Empleados.
  // El manifest scoped se enlaza en app/empleados/layout.tsx.
  // Sitio cerrado: fuera de todos los buscadores.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `if('scrollRestoration'in history){history.scrollRestoration='manual';}` }} />
      </head>
      <body className={`${lato.variable} ${poppins.variable} ${jost.variable} font-sans antialiased`}>
        <SkipToContent />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem themes={["light", "dark", "warm", "pure-dark"]}>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
