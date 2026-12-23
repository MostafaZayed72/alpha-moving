<script setup lang="ts">
import { businessInfo } from '~/data/business'

const form = reactive({
  name: '',
  phone: '',
  service: 'نقل أثاث شامل (فك وتغليف ورفع بالونش)',
  location: '',
  notes: '',
})

const serviceOptions = [
  'نقل أثاث شامل (فك وتغليف ورفع بالونش)',
  'ونش هيدروليك لجميع الأدوار',
  'فك وتركيب الغرف والتكييفات',
  'عناية وتغليف بأعلى جودة',
  'نقل داخل الإسكندرية والمحافظات',
]

function submitToWhatsapp() {
  const lines = [
    `السلام عليكم، أريد الاستفسار / الحجز من موقع ${businessInfo.fullName}:`,
    form.name ? `• الاسم: ${form.name}` : '',
    form.phone ? `• رقم الهاتف: ${form.phone}` : '',
    `• نوع الخدمة: ${form.service}`,
    form.location ? `• المنطقة / المسار: ${form.location}` : '',
    form.notes ? `• تفاصيل إضافية: ${form.notes}` : '',
  ].filter(Boolean)

  const message = encodeURIComponent(lines.join('\n'))
  window.open(`${businessInfo.phones[0].whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section
    id="contact"
    class="border-t border-red-900/10 bg-red-950/[0.03] py-16 sm:py-24 dark:border-red-900/30 dark:bg-crimson-900/30"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-red-800/10 px-4 py-1 text-sm font-semibold text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
        >
          تواصل وحجز فوري
        </span>
        <h2 class="mt-4 text-3xl font-bold text-stone-900 sm:text-4xl dark:text-white">
          للتواصل الآن واحجز موعدك
        </h2>
        <p class="mt-3 text-base text-stone-600 dark:text-stone-400">
          {{ businessInfo.address }} — فريق خدمة العملاء جاهز للرد عليكم على مدار الساعة.
        </p>
      </div>

      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <!-- Direct Contact Cards -->
        <div class="space-y-5 lg:col-span-5" data-aos="fade-up">
          <div
            v-for="phone in businessInfo.phones"
            :key="phone.display"
            class="rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm dark:border-red-900/30 dark:bg-crimson-900/75"
          >
            <div class="text-xs font-semibold text-red-800 dark:text-amber-400">
              {{ phone.label }}
            </div>
            <div
              dir="ltr"
              class="mt-1 text-right text-2xl font-bold tracking-wide text-stone-900 dark:text-white"
            >
              {{ phone.display }}
            </div>
            <div class="mt-4 flex flex-wrap gap-3">
              <a
                :href="phone.tel"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-red-800 to-red-900 px-4 py-2.5 text-sm font-bold text-amber-300 transition hover:from-red-700 hover:to-red-800"
              >
                اتصال مباشر
              </a>
              <a
                :href="phone.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                واتساب
              </a>
            </div>
          </div>

          <!-- Location Card -->
          <div
            class="flex items-center justify-between rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm dark:border-red-900/30 dark:bg-crimson-900/75"
          >
            <div>
              <div class="text-sm font-bold text-stone-900 dark:text-white">
                مقر الشركة الرئيسي
              </div>
              <div class="mt-1 text-xs text-stone-600 dark:text-stone-400">
                دوران السيوف بجوار قرية عبدالوهاب، مول النوراس الدور الأول، الإسكندرية
              </div>
            </div>
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-800/10 text-lg text-red-800 dark:bg-amber-500/15 dark:text-amber-400"
            >
              📍
            </span>
          </div>
        </div>

        <!-- Quick WhatsApp Booking Form -->
        <div
          class="rounded-3xl border border-red-900/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-red-900/30 dark:bg-crimson-900/75"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 class="text-xl font-bold text-stone-900 dark:text-white">
            احجز أو اطلب تسعيرة سريعة عبر واتساب
          </h3>
          <p class="mt-1 text-sm text-stone-600 dark:text-stone-400">
            اكتب بياناتك وسيتم تحويلك مباشرة لمحادثة واتساب مع فريق ألفا.
          </p>

          <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="submitToWhatsapp">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-stone-300">
                الاسم
              </label>
              <input
                v-model="form.name"
                type="text"
                placeholder="مثال: أحمد محمد"
                class="w-full rounded-xl border border-red-900/15 bg-[#fdfbf7] px-4 py-2.5 text-sm text-stone-900 focus:border-red-800 focus:outline-none dark:border-red-900/40 dark:bg-crimson-950 dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-stone-300">
                رقم الهاتف
              </label>
              <input
                v-model="form.phone"
                type="tel"
                dir="ltr"
                placeholder="012xxxxxxxx"
                class="w-full rounded-xl border border-red-900/15 bg-[#fdfbf7] px-4 py-2.5 text-right text-sm text-stone-900 focus:border-red-800 focus:outline-none dark:border-red-900/40 dark:bg-crimson-950 dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-stone-300">
                الخدمة المطلوبة
              </label>
              <select
                v-model="form.service"
                class="w-full rounded-xl border border-red-900/15 bg-[#fdfbf7] px-4 py-2.5 text-sm text-stone-900 focus:border-red-800 focus:outline-none dark:border-red-900/40 dark:bg-crimson-950 dark:text-white dark:focus:border-amber-400"
              >
                <option v-for="option in serviceOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-stone-300">
                المنطقة / المسار
              </label>
              <input
                v-model="form.location"
                type="text"
                placeholder="مثال: السيوف إلى سموحة"
                class="w-full rounded-xl border border-red-900/15 bg-[#fdfbf7] px-4 py-2.5 text-sm text-stone-900 focus:border-red-800 focus:outline-none dark:border-red-900/40 dark:bg-crimson-950 dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div class="sm:col-span-2">
              <label class="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-stone-300">
                تفاصيل إضافية (عدد الغرف، الدور، الحاجة لونش...)
              </label>
              <textarea
                v-model="form.notes"
                rows="3"
                placeholder="اكتب أي تفاصيل تساعدنا في تحديد التكلفة والونش المناسب..."
                class="w-full rounded-xl border border-red-900/15 bg-[#fdfbf7] px-4 py-2.5 text-sm text-stone-900 focus:border-red-800 focus:outline-none dark:border-red-900/40 dark:bg-crimson-950 dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div class="sm:col-span-2">
              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-amber-400 to-amber-500 px-6 py-3.5 text-sm font-bold text-red-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400"
              >
                <WhatsappIcon class="h-5 w-5" />
                <span>إرسال الطلب عبر واتساب</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
