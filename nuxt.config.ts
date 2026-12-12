import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { techConfig } from './app/utils/techConfig'

const toIconifyName = (icon: string) => {
  if (icon.startsWith('i-simple-icons-')) return `simple-icons:${icon.slice('i-simple-icons-'.length)}`
  if (icon.startsWith('i-lucide-')) return `lucide:${icon.slice('i-lucide-'.length)}`
  return icon
}

const bundledIcons = [
  ...new Set([
    ...Object.values(techConfig).map(t => toIconifyName(t.icon)),
    'lucide:sun',
    'lucide:moon',
    'lucide:menu',
    'lucide:x',
    'lucide:loader-circle'
  ])
]

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    'nuxt-svgo',
    '@vueuse/motion/nuxt',
    '@nuxtjs/sitemap',
    '@nuxt/image'
  ],

  devtools: {
    enabled: true
  },

  app: {
    baseURL: '/',
    buildAssetsDir: '/_nuxt/',
    head: {
      htmlAttrs: {
        lang: 'es'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'google-site-verification', content: 'googlecf253da01e2936cf' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        {
          'http-equiv': 'Content-Security-Policy',
          'content': [
            'default-src \'self\'',
            'base-uri \'self\'',
            'object-src \'none\'',
            'form-action \'self\'',
            'connect-src \'self\'',
            'frame-src https://challenges.cloudflare.com',
            'img-src \'self\' data: blob: https://images.unsplash.com https://i.pinimg.com https://raw.githubusercontent.com https://cralpcode.github.io https://avatars.githubusercontent.com',
            'font-src \'self\' data: https://fonts.gstatic.com',
            'style-src \'self\' \'unsafe-inline\' https://fonts.googleapis.com',
            'script-src \'self\' \'unsafe-inline\' https://challenges.cloudflare.com',
            'upgrade-insecure-requests'
          ].join('; ')
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://cralpcode.me/' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://cralpcode.me'
  },

  runtimeConfig: {
    public: {
      turnstileSiteKey: '0x4AAAAAAGr4k4WZCnE5vYPr',
      contactApiUrl: '/api/contact'
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/icons/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/**': {
      headers: {
        'cache-control': 'public, max-age=3600',
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'camera=(), microphone=(), geolocation=()'
      }
    }
  },

  sourcemap: {
    server: false,
    client: false
  },
  features: {
    inlineStyles: true
  },

  compatibilityDate: '2025-01-15',

  nitro: {
    compressPublicAssets: true
  },
  vite: {
    build: {
      assetsInlineLimit: 4096
    },
    plugins: [
      ViteImageOptimizer({
        png: { quality: 80 },
        jpeg: { quality: 75 },
        jpg: { quality: 75 },
        webp: { quality: 80 },
        avif: { quality: 70 }
      })
    ]
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  icon: {
    provider: 'none',
    clientBundle: {
      scan: true,
      icons: bundledIcons,
      sizeLimitKb: 512
    }
  },

  image: {
    domains: [
      'images.unsplash.com',
      'i.pinimg.com',
      'raw.githubusercontent.com',
      'cralpcode.github.io'
    ],
    format: ['webp']
  },

  svgo: {
    autoImportPath: '../public/icons/',
    defaultImport: 'component'
  }
})
