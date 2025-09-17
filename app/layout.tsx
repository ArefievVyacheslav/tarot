import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Таро, которое меняет жизнь | Профессиональные расклады и консультации',
  description: 'Премиальные таро-консультации от опытного таролога. Получите точные ответы на важные вопросы о любви, карьере, финансах. Индивидуальные расклады и персональные прогнозы.',
  keywords: 'таро, таролог, расклад карт, гадание, прогноз, любовь, карьера, финансы, магия',
  authors: [{ name: 'Professional Tarot Reader' }],
  creator: 'Professional Tarot Reader',
  publisher: 'Tarot Consultation',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tarot-consultation.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Таро, которое меняет жизнь',
    description: 'Премиальные таро-консультации от опытного таролога',
    url: 'https://tarot-consultation.vercel.app',
    siteName: 'Tarot Consultation',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Таро консультации',
      },
    ],
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Таро, которое меняет жизнь',
    description: 'Премиальные таро-консультации от опытного таролога',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0d1117" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
