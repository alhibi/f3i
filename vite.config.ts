import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon.svg'],
      manifest: {
        name: 'K3 — مرجع الألمانية اليومية',
        short_name: 'K3',
        description:
          'مرجع عربي تفاعلي للألمانية: ٢٦٤ فعلًا، ١٤٠ صفة، ١٧٦ اسمًا، ٨ عائلات أدوات، ٩ عائلات ضمائر، ٤٢ حرف جر، ٦٠ ظرفًا، ٥٤ أداة ربط، وموسوعة حيّة من ٢٦٤١ مدخلًا و١٦٦ موقفًا: تعابير وتلازمات وصيغ تواصل ومواقف، وتبويب العالم بـ ٢٠ قسمًا: ١٩٦ دولة و١٢٤ نبتة و١٢٠ حيوانًا و٥٢٠ مفردة استكشافية بأسمائها الألمانية ونطقها، وتبويب خمس لغات بـ ٢٠٠ عبارة يومية فصيحة في ١٨ ميدانًا و٥ لغات: الألمانية والإنجليزية والفرنسية والروسية والإسبانية، مع نطق مكتوب بحروف عربية ظاهر دائمًا. يعمل دون إنترنت.',
        lang: 'ar',
        dir: 'rtl',
        id: '/',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        display_override: ['standalone', 'minimal-ui'],
        // A foldable must be able to rotate and resize around its hinge.
        orientation: 'any',
        launch_handler: { client_mode: 'navigate-existing' },
        prefer_related_applications: false,
        background_color: '#F3EDE2',
        theme_color: '#F3EDE2',
        categories: ['education', 'productivity', 'reference'],
        screenshots: [
          {
            src: '/screenshots/verbs.png',
            sizes: '430x932',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'خريطة الأفعال في K3',
          },
          {
            src: '/screenshots/prepositions.png',
            sizes: '430x932',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'حروف الجر وحالاتها في K3',
          },
        ],
        shortcuts: [
          {
            name: 'اليوم',
            short_name: 'اليوم',
            description: 'الطقس والوقت في ألمانيا وبطاقتك الشخصية',
            url: '/',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
          {
            name: 'الأفعال',
            short_name: 'الأفعال',
            description: 'خريطة الأفعال والتصريف الكامل',
            url: '/#/verbs',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
          {
            name: 'أدوات الربط',
            short_name: 'الربط',
            description: 'العائلات الأربع ودليل ترتيب الفعل',
            url: '/#/conjunctions',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
          {
            name: 'الظروف',
            short_name: 'الظروف',
            description: 'المعنى والموقع والنطاق',
            url: '/#/adverbs',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
          {
            name: 'خمس لغات',
            short_name: 'خمس لغات',
            description: 'عبارات يومية بالفصحى مع خمس لغات على خيوط ملوّنة',
            url: '/#/polyglot',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
          {
            name: 'المحفوظات',
            short_name: 'محفوظات',
            description: 'كل ما حفظته من التطبيق على هذا الجهاز',
            url: '/#/saved',
            icons: [
              { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            ],
          },
        ],
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest}'],
        // Install screenshots are fetched by Chrome on demand, not precached.
        globIgnores: ['screenshots/**'],
        cleanupOutdatedCaches: true,
        navigateFallback: '/index.html',
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        // The precache keeps index.html together with the response headers it
        // was fetched with (CSP included). Give the document a fresh revision
        // on every build, so an installed worker refetches it after each
        // deploy even when only the headers in deploy/worker.js changed.
        manifestTransforms: [
          (entries) => {
            const revision = Date.now().toString(36)
            const documents = entries.filter((entry) => entry.url === 'index.html')
            if (documents.length !== 1) {
              throw new Error('expected exactly one index.html precache entry')
            }
            return {
              manifest: entries.map((entry) =>
                entry.url === 'index.html' ? { ...entry, revision } : entry,
              ),
              warnings: [],
            }
          },
        ],
      },
    }),
  ],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 3000,
  },
})
