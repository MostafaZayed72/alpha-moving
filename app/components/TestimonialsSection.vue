<script setup lang="ts">
import { businessInfo } from '~/data/business'

const rowOneLoop = computed(() => [...businessInfo.testimonialsRowOne, ...businessInfo.testimonialsRowOne])
const rowTwoLoop = computed(() => [...businessInfo.testimonialsRowTwo, ...businessInfo.testimonialsRowTwo])
</script>

<template>
  <section
    id="testimonials"
    class="overflow-hidden border-y border-red-900/10 bg-red-950/[0.03] py-16 sm:py-24 dark:border-red-900/30 dark:bg-crimson-900/30"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          آراء عملائنا
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          ماذا يقول عملاء ألفا عن تجربتهم؟
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          أكثر من ١٢ تقييم حقيقي يعكس ثقة عملائنا في السيوف والإسكندرية وجميع المحافظات.
        </p>
      </div>
    </div>

    <!-- Dual-Direction Marquee Strips -->
    <div class="relative mt-12 space-y-6">
      <!-- Soft Edge Fade Masks -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#fdfbf7] to-transparent sm:w-28 dark:from-crimson-950"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#fdfbf7] to-transparent sm:w-28 dark:from-crimson-950"
      />

      <!-- Row 1: Right to Left -->
      <div class="marquee-group overflow-hidden" dir="ltr">
        <div class="animate-marquee-rtl flex w-max gap-5">
          <article
            v-for="(review, idx) in rowOneLoop"
            :key="`r1-${review.id}-${idx}`"
            dir="rtl"
            class="flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm transition hover:border-amber-500/50 sm:w-[380px] dark:border-red-900/30 dark:bg-crimson-900/75"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1 text-amber-500" aria-label="تقييم ٥ من ٥">
                  <svg
                    v-for="star in review.rating"
                    :key="star"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
                <span
                  class="rounded-full bg-red-800/10 px-3 py-0.5 text-[11px] font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-300"
                >
                  {{ review.service }}
                </span>
              </div>

              <p class="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-200">
                "{{ review.quote }}"
              </p>
            </div>

            <div
              class="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-3.5 dark:border-red-900/30"
            >
              <div>
                <div class="text-sm font-bold text-stone-900 dark:text-white">
                  {{ review.name }}
                </div>
                <div class="text-xs text-stone-500 dark:text-stone-400">
                  {{ review.area }}
                </div>
              </div>
              <span class="text-xs font-bold text-amber-600 dark:text-amber-400">عميل موثق ✓</span>
            </div>
          </article>
        </div>
      </div>

      <!-- Row 2: Left to Right -->
      <div class="marquee-group overflow-hidden" dir="ltr">
        <div class="animate-marquee-ltr flex w-max gap-5">
          <article
            v-for="(review, idx) in rowTwoLoop"
            :key="`r2-${review.id}-${idx}`"
            dir="rtl"
            class="flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm transition hover:border-amber-500/50 sm:w-[380px] dark:border-red-900/30 dark:bg-crimson-900/75"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1 text-amber-500" aria-label="تقييم ٥ من ٥">
                  <svg
                    v-for="star in review.rating"
                    :key="star"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
                <span
                  class="rounded-full bg-red-800/10 px-3 py-0.5 text-[11px] font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-300"
                >
                  {{ review.service }}
                </span>
              </div>

              <p class="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-200">
                "{{ review.quote }}"
              </p>
            </div>

            <div
              class="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-3.5 dark:border-red-900/30"
            >
              <div>
                <div class="text-sm font-bold text-stone-900 dark:text-white">
                  {{ review.name }}
                </div>
                <div class="text-xs text-stone-500 dark:text-stone-400">
                  {{ review.area }}
                </div>
              </div>
              <span class="text-xs font-bold text-amber-600 dark:text-amber-400">عميل موثق ✓</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
