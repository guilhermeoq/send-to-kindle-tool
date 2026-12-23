<template>
  <section id="faq" class="border-t border-border/60 py-16 sm:py-20">
    <div class="max-w-3xl mx-auto px-4 sm:px-6">
      <div class="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <Badge variant="secondary" class="mb-3">
          {{ t('faq.badge') }}
        </Badge>
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {{ t('faq.title') }}
        </h2>
      </div>

      <!-- Authentic shadcn/ui Accordion -->
      <div class="border-y border-border divide-y divide-border">
        <div v-for="(item, index) in faqItems" :key="index">
          <button
            type="button"
            @click="toggle(index)"
            :aria-expanded="openIndex === index"
            class="flex w-full items-center justify-between gap-4 py-4 text-left text-sm sm:text-[15px] font-medium text-foreground transition-all hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            <span>{{ item.q }}</span>
            <ChevronDown
              :class="[
                'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                openIndex === index ? 'rotate-180 text-foreground' : ''
              ]"
            />
          </button>

          <div
            v-show="openIndex === index"
            class="pb-4 pt-0.5 text-sm text-muted-foreground leading-relaxed"
          >
            {{ item.a }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const openIndex = ref(0)

const faqItems = computed(() => [
  { q: t('faq.q1'), a: t('faq.a1') },
  { q: t('faq.q2'), a: t('faq.a2') },
  { q: t('faq.q3'), a: t('faq.a3') },
  { q: t('faq.q4'), a: t('faq.a4') }
])

const toggle = (idx) => {
  openIndex.value = openIndex.value === idx ? -1 : idx
}
</script>
