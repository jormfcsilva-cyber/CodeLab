import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/CodeLab/',

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon.svg',
        'codelab.svg'
      ],

      manifest: {
        id: '/CodeLab/',
        name: 'CodeLab — Da Programação à PAP',
        short_name: 'CodeLab',
        description: 'Plataforma educativa de apoio à programação e ao desenvolvimento da PAP.',

        theme_color: '#19543F',
        background_color: '#EFF4F0',

        display: 'standalone',
        orientation: 'any',

        start_url: '/CodeLab/',
        scope: '/CodeLab/',

        lang: 'pt-PT',

        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },

      workbox: {
        globPatterns: [
          '**/*.{js,css,html,ico,png,svg,woff2,docx,wasm}'
        ]
      }
    })
  ]
})