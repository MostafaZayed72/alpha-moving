<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section id="process" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          آلية العمل
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          نقلة من غير توتر في ٤ خطوات منظمة
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          خطوات واضحة تضمن لك راحة البال من لحظة الاتصال حتى استلام المنزل مرتباً بالكامل.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(item, index) in businessInfo.processSteps"
          :key="item.step"
          class="relative rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm dark:border-red-900/30 dark:bg-crimson-900/65"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div class="flex items-center justify-between">
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-red-800 to-red-950 text-base font-bold text-amber-300 ring-1 ring-amber-400/40 shadow-sm"
            >
              {{ item.step }}
            </span>
            <span class="mr-4 h-px flex-1 bg-red-900/15 dark:bg-red-900/40" />
          </div>
          <h3 class="mt-5 text-lg font-bold text-stone-900 dark:text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
