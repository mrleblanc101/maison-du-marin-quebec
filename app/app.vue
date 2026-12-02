<script setup lang="ts">
const { t } = useI18n()

const SITE_URL = import.meta.dev
    ? useRequestURL().origin
    : useRuntimeConfig().public.siteUrl
const OG_IMAGE = `${SITE_URL}/images/og-logo.jpg`

// Auto-generated <html lang>, canonical link, and hreflang alternates for
// every configured locale (fr on maisondumarinquebec.com, en on
// quebecseamensclub.com, per i18n.locales[].domain in nuxt.config).
const localeHead = useLocaleHead({ lang: true, seo: true })
useHead(localeHead)

useSeoMeta({
    title: () => t('seo.title'),
    description: () => t('seo.description'),
    ogTitle: () => t('seo.title'),
    ogDescription: () => t('seo.description'),
    ogType: 'website',
    ogSiteName: () => t('seo.orgName'),
    ogImage: OG_IMAGE,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('seo.ogImageAlt'),
    twitterCard: 'summary_large_image',
    twitterTitle: () => t('seo.title'),
    twitterDescription: () => t('seo.description'),
    twitterImage: OG_IMAGE,
})

useHead({
    meta: [{ name: 'theme-color', content: '#0077b4' }],
})
</script>

<template>
    <NuxtPage />
</template>

<i18n lang="json">
{
    "fr": {
        "seo": {
            "orgName": "La Maison du Marin Québec",
            "title": "La Maison du Marin Québec — Où se rassemblent les marins du monde entier.",
            "description": "Au cœur des installations portuaires, la Maison du Marin est un lieu chaleureux conçu pour accueillir tous les marins en escale au Port de Québec.",
            "ogImageAlt": "Logo de la Maison du Marin Québec"
        }
    },
    "en": {
        "seo": {
            "orgName": "Québec Seamen's Club",
            "title": "Québec Seamen's Club — Where seafarers from around the world come together.",
            "description": "At the heart of the port facilities, the Seamen's Club is a warm place built to welcome every sailor calling at the Port of Québec.",
            "ogImageAlt": "Québec Seamen's Club logo"
        }
    }
}
</i18n>
