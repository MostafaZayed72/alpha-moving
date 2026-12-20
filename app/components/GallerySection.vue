<script setup lang="ts">
import { businessInfo, type GalleryItem } from '~/data/business'

const selectedCategory = ref('الكل')
const activePhoto = ref<GalleryItem | null>(null)

const categories = computed(() => {
  const unique = new Set(businessInfo.gallery.map((item) => item.category))
  return ['الكل', ...Array.from(unique)]
})

const filteredGallery = computed(() => {
  if (selectedCategory.value === 'الكل') {
    return businessInfo.gallery
  }
  return businessInfo.gallery.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <section id="gallery" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          معرض الأعمال والمعدات
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          أسطول ألفا والأوناش الهيدروليك
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          شاهد تجهيزاتنا من الأوناش الهيدروليك والسيارات المغلقة وفريق التغليف والفك والتركيب.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="mt-8 flex flex-wrap items-center justify-center gap-2.5" data-aos="fade-up">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-medium transition"
          :class="
            selectedCategory === cat
              ? 'bg-gradient-to-l from-red-800 to-red-900 font-bold text-amber-300 shadow-sm shadow-red-950/20'
              : 'border border-red-900/15 bg-white text-stone-700 hover:border-red-800/50 dark:border-red-900/35 dark:bg-crimson-900 dark:text-stone-200'
          "
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Gallery Grid -->
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          type="button"
          class="group relative overflow-hidden rounded-3xl border border-red-900/10 bg-white text-right shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-red-900/30 dark:bg-crimson-900"
          data-aos="fade-up"
          :data-aos-delay="(index % 3) * 100"
          @click="activePhoto = item"
        >
          <div class="aspect-[4/3] w-full overflow-hidden bg-stone-200 dark:bg-crimson-950">
            <img
              :src="item.src"
              :alt="item.alt"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-crimson-950/95 via-crimson-950/65 to-transparent p-5 pt-12"
          >
            <span
              class="inline-block rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-bold text-red-950"
            >
              {{ item.category }}
            </span>
            <h3 class="mt-2 text-base font-bold text-white">
              {{ item.title }}
            </h3>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div
      v-if="activePhoto"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      @click.self="activePhoto = null"
    >
      <div
        class="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-500/30 bg-crimson-950 shadow-2xl"
      >
        <button
          type="button"
          aria-label="إغلاق الصورة"
          class="absolute top-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-800 hover:text-amber-300"
          @click="activePhoto = null"
        >
          ✕
        </button>
        <img
          :src="activePhoto.src"
          :alt="activePhoto.alt"
          class="max-h-[75vh] w-full object-contain bg-black/40"
        />
        <div class="p-4 text-center">
          <span class="text-xs font-semibold text-amber-400">{{ activePhoto.category }}</span>
          <div class="mt-1 text-base font-bold text-white">{{ activePhoto.title }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
