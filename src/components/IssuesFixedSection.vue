<template>
  <section id="fixes" class="border-t border-border/60 py-16 sm:py-20">
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="info" class="mb-3">
          {{ t('fixes.badge') }}
        </Badge>
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">
          {{ t('fixes.title') }}
        </h2>
        <p class="text-sm sm:text-base text-muted-foreground">
          {{ t('fixes.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <!-- Issue 1: UTF-8 -->
        <Card class="p-6 flex flex-col justify-between transition-colors hover:border-blue-500/40">
          <div>
            <div class="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-blue-600 dark:text-blue-400 mb-4">
              <Code2 class="h-4 w-4" />
            </div>
            <h3 class="text-base font-semibold tracking-tight text-foreground mb-2">
              {{ t('fixes.issue1Title') }}
            </h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
              {{ t('fixes.issue1Desc') }}
            </p>
          </div>
          <div class="mt-5 rounded-md border border-border bg-background/80 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
            <span class="text-red-600 dark:text-red-400 line-through">â€œOlá mundoâ€</span>
            <ArrowRight class="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span class="text-emerald-600 dark:text-emerald-400 font-medium">“Olá mundo”</span>
          </div>
        </Card>

        <!-- Issue 2: Body ID Link -->
        <Card class="p-6 flex flex-col justify-between transition-colors hover:border-blue-500/40">
          <div>
            <div class="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-blue-600 dark:text-blue-400 mb-4">
              <Link2Off class="h-4 w-4" />
            </div>
            <h3 class="text-base font-semibold tracking-tight text-foreground mb-2">
              {{ t('fixes.issue2Title') }}
            </h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
              {{ t('fixes.issue2Desc') }}
            </p>
          </div>
          <div class="mt-5 rounded-md border border-border bg-background/80 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
            <span class="text-red-600 dark:text-red-400 line-through">chapter1.xhtml#bodyID</span>
            <ArrowRight class="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span class="text-emerald-600 dark:text-emerald-400 font-medium">chapter1.xhtml</span>
          </div>
        </Card>

        <!-- Issue 3: Language Metadata -->
        <Card class="p-6 flex flex-col justify-between transition-colors hover:border-blue-500/40">
          <div>
            <div class="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-blue-600 dark:text-blue-400 mb-4">
              <Globe2 class="h-4 w-4" />
            </div>
            <h3 class="text-base font-semibold tracking-tight text-foreground mb-2">
              {{ t('fixes.issue3Title') }}
            </h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
              {{ t('fixes.issue3Desc') }}
            </p>
          </div>
          <div class="mt-5 rounded-md border border-border bg-background/80 px-3.5 py-2.5 font-mono text-xs">
            <span class="text-blue-600 dark:text-blue-400">&lt;dc:language&gt;</span><span class="text-emerald-600 dark:text-emerald-400 font-medium">pt-BR</span><span class="text-blue-600 dark:text-blue-400">&lt;/dc:language&gt;</span>
          </div>
        </Card>

        <!-- Issue 4: Stray Image Tags -->
        <Card class="p-6 flex flex-col justify-between transition-colors hover:border-blue-500/40">
          <div>
            <div class="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-blue-600 dark:text-blue-400 mb-4">
              <ImageMinus class="h-4 w-4" />
            </div>
            <h3 class="text-base font-semibold tracking-tight text-foreground mb-2">
              {{ t('fixes.issue4Title') }}
            </h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
              {{ t('fixes.issue4Desc') }}
            </p>
          </div>
          <div class="mt-5 rounded-md border border-border bg-background/80 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
            <span class="text-red-600 dark:text-red-400 line-through">&lt;img alt="" /&gt;</span>
            <ArrowRight class="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span class="text-emerald-600 dark:text-emerald-400 font-medium">{{ t('fixes.issue4After') }}</span>
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Code2, Link2Off, Globe2, ImageMinus, ArrowRight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import Badge from '@/components/ui/Badge.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>
