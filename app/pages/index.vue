<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const canonicalUrl = `${siteOrigin}/`
const ogImageUrl = `${siteOrigin}/images/logo.jpg`

useSeoMeta({
  title: `${businessInfo.name} | نقلة من غير توتر`,
  description: businessInfo.tagline,
  keywords:
    'ألفا لنقل الأثاث, شركة ألفا, نقل عفش السيوف, نقل اثاث الاسكندرية, ونش هيدروليك, تغليف الاثاث, فك وتركيب اثاث',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogTitle: `${businessInfo.name} | نقلة من غير توتر`,
  ogDescription: businessInfo.tagline,
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  ogImageAlt: businessInfo.fullName,
  twitterCard: 'summary_large_image',
  twitterTitle: `${businessInfo.name} | نقلة من غير توتر`,
  twitterDescription: businessInfo.tagline,
  twitterImage: ogImageUrl,
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MovingCompany',
        name: businessInfo.fullName,
        description: businessInfo.tagline,
        url: canonicalUrl,
        logo: ogImageUrl,
        image: ogImageUrl,
        telephone: ['+201207773024', '+201207773025'],
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'دوران السيوف بجوار قرية عبدالوهاب، مول النوراس الدور الأول',
          addressLocality: 'الإسكندرية',
          addressRegion: 'الإسكندرية',
          addressCountry: 'EG',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 31.2357,
          longitude: 29.9885,
        },
        areaServed: [
          { '@type': 'Place', name: 'السيوف، الإسكندرية' },
          { '@type': 'City', name: 'الإسكندرية' },
          { '@type': 'Country', name: 'مصر' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <GallerySection />
    <WhyUsSection />
    <ProcessSection />
    <TestimonialsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
