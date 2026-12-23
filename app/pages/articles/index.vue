<script setup lang="ts">
import { businessInfo, getPublishedArticles } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const ogImageUrl = `${siteOrigin}/images/logo.jpg`
const canonicalUrl = `${siteOrigin}/articles`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: `المقالات ونصائح نقل الأثاث | ${businessInfo.fullName}`,
  description:
    'مقالات وإرشادات عملية من مؤسسة ألفا لنقل ورفع الأثاث بدوران السيوف في الإسكندرية حول الأوناش الهيدروليك والكهربائية، التغليف، والسيارات المغلقة.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/articles`,
  ogTitle: `المقالات ونصائح نقل الأثاث | ${businessInfo.fullName}`,
  ogDescription:
    'دليلك الشامل لنقل ورفع الأثاث بأمان تام مع مؤسسة ألفا بدوران السيوف والإسكندرية.',
  ogImage: ogImageUrl,
  ogImageAlt: `المقالات ونصائح نقل الأثاث | ${businessInfo.fullName}`,
  twitterCard: 'summary_large_image',
  twitterTitle: `المقالات ونصائح نقل الأثاث | ${businessInfo.fullName}`,
  twitterDescription:
    'دليلك الشامل لنقل ورفع الأثاث بأمان تام مع مؤسسة ألفا بدوران السيوف والإسكندرية.',
  twitterImage: ogImageUrl,
})

const publishedArticles = computed(() => getPublishedArticles())
const selectedCategory = ref('الكل')
const currentPage = ref(1)
const perPage = 3
const listSectionRef = ref<HTMLElement | null>(null)

const categories = computed(() => {
  const unique = new Set(publishedArticles.value.map((a) => a.category))
  return ['الكل', ...Array.from(unique)]
})

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'الكل') {
    return publishedArticles.value
  }
  return publishedArticles.value.filter((a) => a.category === selectedCategory.value)
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredArticles.value.length / perPage)))

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredArticles.value.slice(start, start + perPage)
})

watch(selectedCategory, () => {
  currentPage.value = 1
})

watch(totalPages, (nextTotal) => {
  if (currentPage.value > nextTotal) {
    currentPage.value = nextTotal
  }
})

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value || page === currentPage.value) {
    return
  }
  currentPage.value = page
  if (import.meta.client && listSectionRef.value) {
    listSectionRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div ref="listSectionRef" class="py-12 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400" aria-label="مسار التنقل">
        <NuxtLink to="/" class="transition hover:text-red-800 dark:hover:text-amber-400">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-stone-900 dark:text-white">المقالات</span>
      </nav>

      <!-- Header -->
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          المدونة والمقالات
        </span>
        <h1 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          مقالات ونصائح نقل ورفع الأثاث
        </h1>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          دليلك العملي لنقل أثاث منزلك بأمان تام وتغليف القطع الحساسة والاستفادة من الأوناش الهيدروليك والكهربائية.
        </p>
      </div>

      <!-- Category Filter -->
      <div class="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-medium transition"
          :class="
            selectedCategory === cat
              ? 'bg-gradient-to-l from-red-800 to-red-900 font-bold text-amber-300 shadow-sm'
              : 'border border-red-900/15 bg-white text-stone-700 hover:border-red-800/50 dark:border-red-900/35 dark:bg-crimson-900 dark:text-stone-200'
          "
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Articles Grid -->
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article
          v-for="(article, index) in paginatedArticles"
          :key="article.id"
          class="group flex flex-col overflow-hidden rounded-3xl border border-red-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-red-900/30 dark:bg-crimson-900/65"
          data-aos="fade-up"
          :data-aos-delay="index * 80"
        >
          <NuxtLink :to="`/articles/${article.slug}`" class="block aspect-[16/10] w-full overflow-hidden bg-stone-200 dark:bg-crimson-950">
            <img
              :src="article.image"
              :alt="article.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </NuxtLink>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-full bg-red-800/10 px-3 py-1 font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
                >
                  {{ article.category }}
                </span>
                <span class="text-stone-500 dark:text-stone-400">{{ article.readTime }}</span>
              </div>

              <h2 class="mt-4 text-lg font-bold leading-snug text-stone-900 dark:text-white">
                <NuxtLink
                  :to="`/articles/${article.slug}`"
                  class="transition hover:text-red-800 dark:hover:text-amber-400"
                >
                  {{ article.title }}
                </NuxtLink>
              </h2>
              <p class="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {{ article.excerpt }}
              </p>
            </div>

            <NuxtLink
              :to="`/articles/${article.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red-800 transition hover:text-red-700 dark:text-amber-400"
            >
              <span>اقرأ المقال كاملاً</span>
              <span>←</span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Pagination -->
      <div
        v-if="totalPages > 1"
        class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-red-900/10 pt-8 sm:flex-row dark:border-red-900/30"
      >
        <p class="text-sm text-stone-600 dark:text-stone-400">
          صفحة <span class="font-bold text-stone-900 dark:text-white">{{ currentPage }}</span> من
          <span class="font-bold text-stone-900 dark:text-white">{{ totalPages }}</span>
          ({{ filteredArticles.length }} مقال)
        </p>

        <nav class="flex flex-wrap items-center justify-center gap-2" aria-label="ترقيم صفحات المقالات">
          <button
            type="button"
            :disabled="currentPage === 1"
            class="inline-flex items-center gap-1.5 rounded-xl border border-red-900/15 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-red-800/50 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-45 dark:border-red-900/35 dark:bg-crimson-900 dark:text-stone-200 dark:hover:border-amber-400 dark:hover:text-amber-400"
            @click="goToPage(currentPage - 1)"
          >
            <span>→</span>
            <span>السابق</span>
          </button>

          <button
            v-for="page in totalPages"
            :key="page"
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition"
            :class="
              currentPage === page
                ? 'bg-gradient-to-l from-red-800 to-red-900 text-amber-300 shadow-sm ring-1 ring-amber-400/40'
                : 'border border-red-900/15 bg-white text-stone-700 hover:border-red-800/50 hover:text-red-800 dark:border-red-900/35 dark:bg-crimson-900 dark:text-stone-200 dark:hover:border-amber-400 dark:hover:text-amber-400'
            "
            :aria-current="currentPage === page ? 'page' : undefined"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>

          <button
            type="button"
            :disabled="currentPage === totalPages"
            class="inline-flex items-center gap-1.5 rounded-xl border border-red-900/15 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-red-800/50 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-45 dark:border-red-900/35 dark:bg-crimson-900 dark:text-stone-200 dark:hover:border-amber-400 dark:hover:text-amber-400"
            @click="goToPage(currentPage + 1)"
          >
            <span>التالي</span>
            <span>←</span>
          </button>
        </nav>
      </div>
    </div>
  </div>
</template>
