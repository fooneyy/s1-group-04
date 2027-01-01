import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { VitePWA } from 'vite-plugin-pwa'

// Group project v1.1 · Setup lead <matric>
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
        // Change to 'prompt' if your app keeps Lab 10's <ReloadPrompt /> in Layout
        registerType: 'autoUpdate',
        includeAssets: ['icons/apple-touch-icon.png'],
        manifest: {
            name: 'CampusEats · s1-team-rahmah',
            short_name: 'CampusEats',
            description: 'Pre-order food from IIUM mahallah shops.',
            start_url: '/',
            scope: '/',
            display: 'standalone',
            theme_color: '#00685e',
            background_color: '#f7f8fa',
            icons: [
            { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
            {
                src: '/icons/maskable-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
            ],
        },
        workbox: {
            globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
            navigateFallback: '/index.html',
            navigateFallbackDenylist: [/^\/__\//],
            // First matching route wins, so member routes stay above menu-images.
            // Write every urlPattern inline (Workbox serializes functions into sw.js).
            runtimeCaching: [
            // ── Feature: <feature> · owner <matric> ──

            // ── Feature: Allergen and Halal Information · owner 2410285 ──
            {
                urlPattern: ({ url }) => url.pathname === '/data/allergens.json',
                handler: "StaleWhileRevalidate",
                options: {
                    cacheName: "allergen-data"
                },
            },
            // ── Feature: <feature> · owner <matric> ──

            // ── App: menu photos (links to other sites) · Setup lead ──
            {
                urlPattern: ({ request }) => request.destination === 'image',
                handler: 'CacheFirst',
                options: {
                cacheName: 'menu-images',
                expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [0, 200] },
                },
            },
            ],
        },
        }),
    ],
    // Paste the existing `test: { ... }` block from your base repo right here
    test: {
        environment: 'jsdom',
        setupFiles: './src/setupTests.js',
    },
})
