import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Таро консультации - Мистические расклады',
    short_name: 'Mystic Tarot',
    description: 'Премиальные таро-консультации от опытного таролога. Получите точные ответы на важные вопросы о любви, карьере, финансах.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d1117',
    theme_color: '#f59e0b',
    orientation: 'portrait',
    scope: '/',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    categories: ['lifestyle', 'entertainment', 'consulting'],
    lang: 'ru',
  }
}
