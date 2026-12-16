/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'icons/icon.svg', 'audio/manifest.json'],
      manifest: {
        name: 'لینگوآپ | LingoUp',
        short_name: 'لینگوآپ',
        description: 'یادگیری انگلیسی برای فارسی‌زبانان با درس تعاملی، دستیار صوتی، پادکست و کتاب داستان — حتی بدون اینترنت',
        lang: 'fa',
        dir: 'rtl',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        theme_color: '#6D4AFF',
        background_color: '#F7F5FF',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Everything the app needs (code, fonts, icons and the neural audio pack) is precached for offline use.
        globPatterns: ['**/*.{js,css,html,woff2,png,svg,json,mp3}'],
        // The neural audio pack is ~30 MB across ~2000 small clips; it is downloaded once in the background.
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], globals: true, css: false },
})
