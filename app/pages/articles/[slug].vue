<script setup lang="ts">
import { businessInfo, getPublishedArticles } from '~/data/business'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const publishedArticles = computed(() => getPublishedArticles())

const article = computed(() =>
  publishedArticles.value.find((item) => item.slug === slug.value)
)

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'المقال غير موجود',
  })
}

const relatedArticles = computed(() =>
  publishedArticles.value.filter((item) => item.slug !== slug.value).slice(0, 2)
)

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const articleImageUrl = computed(() => `${siteOrigin}${article.value?.image || '/images/logo.jpg'}`)

useSeoMeta({
  title: () => article.value?.seoTitle || businessInfo.fullName,
  description: () => article.value?.seoDescription || businessInfo.tagline,
  keywords: () => article.value?.keywords || '',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'article',
  ogUrl: () => `${siteOrigin}/articles/${slug.value}`,
  ogTitle: () => article.value?.seoTitle || businessInfo.fullName,
  ogDescription: () => article.value?.seoDescription || businessInfo.tagline,
  ogImage: articleImageUrl,
  ogImageAlt: () => article.value?.title || businessInfo.fullName,
  twitterCard: 'summary_large_image',
  twitterTitle: () => article.value?.seoTitle || businessInfo.fullName,
  twitterDescription: () => article.value?.seoDescription || businessInfo.tagline,
  twitterImage: articleImageUrl,
})

useHead({
  link: [{ rel: 'canonical', href: () => `${siteOrigin}/articles/${slug.value}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.value?.title,
          description: article.value?.seoDescription,
          image: articleImageUrl.value,
          datePublished: article.value?.publishedAt,
          author: {
            '@type': 'Organization',
            name: businessInfo.fullName,
          },
        })
      ),
    },
  ],
})
</script>

<template>
  <article v-if="article" class="py-12 sm:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav
        class="mb-8 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400"
        aria-label="مسار التنقل"
      >
        <NuxtLink to="/" class="transition hover:text-red-800 dark:hover:text-amber-400">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <NuxtLink to="/articles" class="transition hover:text-red-800 dark:hover:text-amber-400">
          المقالات
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-stone-900 dark:text-white">{{ article.title }}</span>
      </nav>

      <!-- Meta & Title -->
      <header data-aos="fade-up">
        <div class="flex flex-wrap items-center gap-3 text-xs">
          <span
            class="rounded-full bg-red-800/10 px-3.5 py-1 font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
          >
            {{ article.category }}
          </span>
          <span class="text-stone-500 dark:text-stone-400">{{ article.readTime }}</span>
          <span class="text-stone-300 dark:text-stone-700">•</span>
          <time :datetime="article.publishedAt" class="text-stone-500 dark:text-stone-400">
            {{ article.publishedAt }}
          </time>
        </div>

        <h1 class="mt-4 text-3xl font-bold leading-snug text-stone-900 sm:text-4xl dark:text-white">
          {{ article.title }}
        </h1>
        <p class="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
          {{ article.excerpt }}
        </p>
      </header>

      <!-- Cover Image -->
      <div
        class="mt-8 overflow-hidden rounded-3xl border border-red-900/15 bg-stone-200 shadow-lg dark:border-red-900/35 dark:bg-crimson-900"
        data-aos="fade-up"
      >
        <img
          :src="article.image"
          :alt="article.title"
          class="aspect-[16/9] w-full object-cover"
        />
      </div>

      <!-- Article Body -->
      <div class="mt-10 space-y-6 text-base leading-loose text-stone-700 sm:text-lg dark:text-stone-300">
        <p v-for="(paragraph, i) in article.content" :key="i">
          {{ paragraph }}
        </p>

        <div
          v-for="section in article.sections"
          :key="section.heading"
          class="rounded-2xl border border-red-900/10 bg-white p-6 shadow-xs dark:border-red-900/30 dark:bg-crimson-900/65"
        >
          <h2 class="text-xl font-bold text-stone-900 dark:text-amber-300">
            {{ section.heading }}
          </h2>
          <p class="mt-2 text-base leading-relaxed text-stone-600 dark:text-stone-300">
            {{ section.body }}
          </p>
        </div>
      </div>

      <!-- CTA Banner inside Article -->
      <div
        class="mt-12 rounded-3xl border border-amber-500/35 bg-gradient-to-l from-crimson-900 via-red-950 to-crimson-950 p-8 text-white shadow-xl"
      >
        <h3 class="text-xl font-bold sm:text-2xl">
          تحتاج إلى نقل أو رفع أثاثك مع شركة ألفا؟
        </h3>
        <p class="mt-2 text-sm text-stone-200">
          فريقنا في السيوف وجميع أحياء الإسكندرية متاح على مدار الساعة للرد على استفساراتكم.
        </p>
        <div class="mt-5 flex flex-wrap gap-3">
          <a
            :href="businessInfo.phones[0].tel"
            class="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-red-950 transition hover:bg-amber-300"
          >
            <span>اتصل الآن:</span>
            <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
          </a>
          <a
            :href="businessInfo.phones[0].whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500/20"
          >
            <WhatsappIcon class="h-4 w-4 text-[#25D366]" />
            <span>واتساب مباشر</span>
          </a>
        </div>
      </div>

      <!-- Related Articles -->
      <div v-if="relatedArticles.length" class="mt-14 border-t border-red-900/10 pt-10 dark:border-red-900/30">
        <h3 class="text-xl font-bold text-stone-900 dark:text-white">مقالات ذات صلة</h3>
        <div class="mt-6 grid gap-6 sm:grid-cols-2">
          <NuxtLink
            v-for="rel in relatedArticles"
            :key="rel.id"
            :to="`/articles/${rel.slug}`"
            class="group overflow-hidden rounded-2xl border border-red-900/10 bg-white p-4 transition hover:border-amber-500/50 dark:border-red-900/30 dark:bg-crimson-900/65"
          >
            <div class="aspect-[16/9] overflow-hidden rounded-xl bg-stone-200 dark:bg-crimson-950">
              <img
                :src="rel.image"
                :alt="rel.title"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div class="mt-3 text-xs font-semibold text-red-800 dark:text-amber-400">
              {{ rel.category }}
            </div>
            <div class="mt-1 font-bold text-stone-900 transition group-hover:text-red-800 dark:text-white dark:group-hover:text-amber-400">
              {{ rel.title }}
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </article>
</template>
