<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section
    id="why-us"
    class="border-y border-red-900/10 bg-red-950/[0.03] py-16 sm:py-24 dark:border-red-900/30 dark:bg-crimson-900/30"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- 3 Pillars -->
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          لماذا شركة ألفا؟
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          مع ألفا كل حاجة بتمشي أسهل
        </h2>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <div
          v-for="(pillar, idx) in businessInfo.pillars"
          :key="pillar.title"
          class="rounded-3xl border border-red-900/10 bg-white p-8 text-center shadow-sm transition hover:border-amber-500/50 dark:border-red-900/30 dark:bg-crimson-900/70"
          data-aos="fade-up"
          :data-aos-delay="idx * 100"
        >
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-800 to-red-950 text-xl font-bold text-amber-300 ring-2 ring-amber-400/50"
          >
            {{ idx + 1 }}
          </div>
          <h3 class="mt-5 text-2xl font-bold text-stone-900 dark:text-white">
            {{ pillar.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {{ pillar.description }}
          </p>
        </div>
      </div>

      <!-- Alpha Promise Banner -->
      <div
        class="mt-12 overflow-hidden rounded-3xl border border-amber-500/35 bg-gradient-to-l from-crimson-900 via-red-950 to-crimson-950 p-8 text-white shadow-xl sm:p-10"
        data-aos="fade-up"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <span
              class="inline-block rounded-full bg-amber-400/15 px-3.5 py-1 text-xs font-semibold text-amber-300"
            >
              مقر الشركة في السيوف • الإسكندرية
            </span>
            <h3 class="mt-3 text-2xl font-bold sm:text-3xl">
              ألفا.. انقل بيتك وسيب الباقي علينا
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-stone-200 sm:text-base">
              نضمن لك تجربة نقل مريحة ومنظمة بدون أي قلق على مقتنياتك، مع تجهيزات متكاملة من الباب للباب:
            </p>
            <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">
              <li
                v-for="item in businessInfo.highlightsFeatures"
                :key="item"
                class="flex items-center gap-2 text-sm text-stone-100"
              >
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-red-950">
                  ✓
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              :href="businessInfo.phones[0].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-500 px-6 py-3.5 text-center text-sm font-bold text-red-950 shadow-lg transition hover:from-amber-300 hover:to-amber-400 lg:w-auto"
            >
              احجز موعدك الآن عبر واتساب
            </a>
            <a
              :href="businessInfo.phones[1].tel"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/35 bg-red-950/70 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-900 lg:w-auto"
            >
              <span>اتصل على:</span>
              <span dir="ltr">{{ businessInfo.phones[1].display }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
