<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section id="services" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          خدمات ألفا لنقل الأثاث
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          كل ما تحتاجه لنقل ورفع أثاثك بأمان تام
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          نقدم خدمة متكاملة تبدأ من الفك والتغليف بأعلى جودة وتنتهي بالرفع بالونش والتركيب في نفس اليوم.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(service, index) in businessInfo.services"
          :key="service.id"
          class="group relative overflow-hidden rounded-3xl border border-red-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-xl hover:shadow-red-950/10 dark:border-red-900/30 dark:bg-crimson-900/60 dark:hover:border-amber-400/50"
          data-aos="fade-up"
          :data-aos-delay="(index % 3) * 100"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-stone-200 dark:bg-crimson-950">
            <img
              :src="service.image"
              :alt="service.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-crimson-950/70 via-transparent to-transparent"
            />
            <div
              class="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-red-800 to-red-950 text-amber-300 ring-1 ring-amber-400/50 shadow-lg"
            >
              <!-- Truck -->
              <svg
                v-if="service.icon === 'truck'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>

              <!-- Winch / Lift -->
              <svg
                v-else-if="service.icon === 'winch'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 3v12" />
                <path d="m8 7 4-4 4 4" />
                <rect x="4" y="15" width="16" height="6" rx="2" />
              </svg>

              <!-- Tools -->
              <svg
                v-else-if="service.icon === 'tools'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                />
              </svg>

              <!-- Box -->
              <svg
                v-else-if="service.icon === 'box'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>

              <!-- Shield -->
              <svg
                v-else-if="service.icon === 'shield'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>

              <!-- Refresh / Intercity -->
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-stone-900 dark:text-white">
              {{ service.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {{ service.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
