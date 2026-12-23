<template>
  <section id="privacy" class="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <Card class="overflow-hidden">
        <!-- Header Area -->
        <div class="relative px-6 py-10 sm:px-12 sm:py-12 text-center">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-[420px] rounded-full bg-primary/10 blur-[80px]"
          />

          <div class="relative">
            <div class="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <ShieldCheck class="h-5 w-5" />
            </div>

            <div class="mb-3 flex justify-center">
              <Badge variant="success">
                {{ t('privacy.badge') }}
              </Badge>
            </div>

            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">
              {{ t('privacy.title') }}
            </h2>

            <p class="max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
              {{ t('privacy.desc') }}
            </p>
          </div>
        </div>

        <!-- 3-Column Split Feature Strip -->
        <div class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border border-t border-border bg-background/40">
          <div class="p-6">
            <div class="flex items-center gap-2.5 mb-2">
              <Lock class="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <h3 class="text-sm font-semibold text-foreground">
                {{ t('privacy.card1Title') }}
              </h3>
            </div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              {{ t('privacy.card1Desc') }}
            </p>
          </div>

          <div class="p-6">
            <div class="flex items-center gap-2.5 mb-2">
              <Zap class="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <h3 class="text-sm font-semibold text-foreground">
                {{ t('privacy.card2Title') }}
              </h3>
            </div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              {{ t('privacy.card2Desc') }}
            </p>
          </div>

          <div class="p-6">
            <div class="flex items-center gap-2.5 mb-2">
              <Github class="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <h3 class="text-sm font-semibold text-foreground">
                {{ t('privacy.card3Title') }}
              </h3>
            </div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              {{ t('privacy.card3Desc') }}
            </p>
          </div>
        </div>
      </Card>
    </div>
  </section>
</template>

<script setup>
import { ShieldCheck, Lock, Zap, Github } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import Badge from '@/components/ui/Badge.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>
