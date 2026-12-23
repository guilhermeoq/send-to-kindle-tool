<template>
  <section id="how-it-works" class="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="info" class="mb-3">
          {{ t('howItWorks.badge') }}
        </Badge>
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">
          {{ t('howItWorks.title') }}
        </h2>
        <p class="text-sm sm:text-base text-muted-foreground">
          {{ t('howItWorks.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <Card
          v-for="step in steps"
          :key="step.num"
          class="p-6 transition-colors hover:border-blue-500/40"
        >
          <div class="flex items-center justify-between mb-5">
            <div class="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-blue-600 dark:text-blue-400">
              <component :is="step.icon" class="h-4 w-4" />
            </div>
            <span class="font-mono text-xs text-muted-foreground">
              {{ t('howItWorks.stepPrefix') }} {{ step.num }}
            </span>
          </div>

          <h3 class="text-base font-semibold tracking-tight text-foreground mb-2">
            {{ t(step.titleKey) }}
          </h3>
          <p class="text-sm text-muted-foreground leading-relaxed">
            {{ t(step.descKey) }}
          </p>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { UploadCloud, Cpu, Send } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import Badge from '@/components/ui/Badge.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

const steps = [
  {
    num: '01',
    icon: UploadCloud,
    titleKey: 'howItWorks.step1Title',
    descKey: 'howItWorks.step1Desc'
  },
  {
    num: '02',
    icon: Cpu,
    titleKey: 'howItWorks.step2Title',
    descKey: 'howItWorks.step2Desc'
  },
  {
    num: '03',
    icon: Send,
    titleKey: 'howItWorks.step3Title',
    descKey: 'howItWorks.step3Desc'
  }
]
</script>
