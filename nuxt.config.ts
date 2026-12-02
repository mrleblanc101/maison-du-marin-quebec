// https://nuxt.com/docs/api/configuration/nuxt-config

// One locale per domain. The site is statically generated, so each domain
// gets its own build: set SITE_LOCALE=fr for the French site (defaults to en).
// At runtime the locale is resolved from the host; SITE_LOCALE only decides
// which locale gets prerendered and which domain is used as the canonical base.
const SITE_DOMAINS = {
    fr: 'maisondumarinquebec.com',
    en: 'quebecseamensclub.com',
} as const
const siteLocale = process.env.SITE_LOCALE === 'fr' ? 'fr' : 'en'
const siteUrl = `https://${SITE_DOMAINS[siteLocale]}`

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },

    css: ['~/assets/css/main.css'],

    app: {
        baseURL: process.env.NUXT_APP_BASE_URL || '/',
        head: {
            link: [
                {
                    rel: 'icon',
                    type: 'image/svg+xml',
                    href: `${process.env.NUXT_APP_BASE_URL || '/'}images/logo.svg`,
                },
                {
                    rel: 'icon',
                    href: `${process.env.NUXT_APP_BASE_URL || '/'}favicon.ico`,
                    sizes: '48x48',
                },
                {
                    rel: 'apple-touch-icon',
                    href: `${process.env.NUXT_APP_BASE_URL || '/'}apple-touch-icon.png`,
                },
                {
                    rel: 'manifest',
                    href: `${process.env.NUXT_APP_BASE_URL || '/'}manifest.webmanifest`,
                },
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                {
                    rel: 'preconnect',
                    href: 'https://fonts.gstatic.com',
                    crossorigin: '',
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Public+Sans:wght@400;500;600;700&display=swap',
                },
            ],
        },
    },

    runtimeConfig: {
        public: {
            // Cloudflare builds expose the commit: Workers Builds as
            // WORKERS_CI_COMMIT_SHA, Pages as CF_PAGES_COMMIT_SHA.
            gitShortSha: (
                process.env.WORKERS_CI_COMMIT_SHA ||
                process.env.CF_PAGES_COMMIT_SHA ||
                '0000000'
            ).slice(0, 7),
            siteUrl,
        },
    },

    modules: [
        '@nuxt/eslint',
        '@nuxt/fonts',
        '@nuxt/icon',
        '@nuxt/image',
        '@nuxt/scripts',
        '@nuxtjs/i18n',
    ],

    scripts: {
        registry: {
            googleTagManager: {
                id: 'GTM-WJZLB3NS',
                trigger: 'onNuxtReady',
            },
        },
    },

    i18n: {
        baseUrl: siteUrl,
        differentDomains: true,
        strategy: 'no_prefix',
        locales: [
            {
                code: 'fr',
                language: 'fr-CA',
                name: 'Français',
                domain: SITE_DOMAINS.fr,
            },
            {
                code: 'en',
                language: 'en-CA',
                name: 'English',
                domain: SITE_DOMAINS.en,
            },
        ],
        defaultLocale: siteLocale,
        detectBrowserLanguage: false,
    },

    vite: {
        optimizeDeps: {
            include: ['swiper/modules', 'swiper/vue'],
        },
    },
})
