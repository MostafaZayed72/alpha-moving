<script setup lang="ts">
import { getPublishedArticles } from '~/data/business'

const latestArticles = computed(() => getPublishedArticles().slice(0, 3))
</script>

<template>
  <section id="articles" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          المقالات والنصائح
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          نصائح وإرشادات لنقل أثاث بدون توتر
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          مقالات عملية تساعدك على تجهيز منزلك والاستفادة القصوى من أوناش الرفع والتغليف الاحترافي.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article
          v-for="(article, index) in latestArticles"
          :key="article.id"
          class="group flex flex-col overflow-hidden rounded-3xl border border-red-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-red-900/30 dark:bg-crimson-900/65"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <NuxtLink
            :to="`/articles/${article.slug}`"
            class="block aspect-[16/10] w-full overflow-hidden bg-stone-200 dark:bg-crimson-950"
          >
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
                <span class="text-stone-500 dark:text-stone-400">
                  {{ article.readTime }}
                </span>
              </div>

              <h3 class="mt-4 text-lg font-bold leading-snug text-stone-900 dark:text-white">
                <NuxtLink
                  :to="`/articles/${article.slug}`"
                  class="transition hover:text-red-800 dark:hover:text-amber-400"
                >
                  {{ article.title }}
                </NuxtLink>
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {{ article.excerpt }}
              </p>
            </div>

            <NuxtLink
              :to="`/articles/${article.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red-800 transition hover:text-red-700 dark:text-amber-400 dark:hover:text-amber-300"
            >
              <span>اقرأ المقال كاملاً</span>
              <span>←</span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <div class="mt-10 text-center" data-aos="fade-up">
        <NuxtLink
          to="/articles"
          class="inline-flex items-center gap-2 rounded-2xl border border-red-900/20 bg-white px-6 py-3 text-sm font-bold text-red-950 shadow-xs transition hover:border-red-800 hover:text-red-800 dark:border-red-900/40 dark:bg-crimson-900 dark:text-stone-100 dark:hover:border-amber-400 dark:hover:text-amber-400"
        >
          <span>عرض جميع المقالات</span>
          <span>←</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
