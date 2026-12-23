<template>
  <footer class="border-t border-border/60 bg-background py-10">
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-border/60 text-center sm:text-left">
        <!-- Brand & Stack -->
        <div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <div class="flex items-center gap-2">
            <div class="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
              <BookOpen class="h-3.5 w-3.5" />
            </div>
            <span class="text-sm font-semibold tracking-tight text-foreground">
              {{ t('nav.brand') }}
            </span>
            <span class="font-mono text-xs text-muted-foreground">v2.0</span>
          </div>
          <span class="hidden sm:inline text-border">•</span>
          <p class="text-xs text-muted-foreground">
            {{ t('footer.madeWith') }}
          </p>
        </div>

        <!-- External Links -->
        <div class="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <a
            href="https://www.amazon.com/sendtokindle"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <span>{{ t('footer.amazonLink') }}</span>
            <ArrowUpRight class="h-3 w-3" />
          </a>
          <span class="text-border">•</span>
          <a
            href="https://github.com/guilhermeoq/send-to-kindle-tool"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <span>{{ t('footer.githubLink') }}</span>
            <ArrowUpRight class="h-3 w-3" />
          </a>
        </div>
      </div>

      <!-- Disclaimer -->
      <p class="pt-6 text-center text-xs text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed">
        {{ t('footer.disclaimer') }}
      </p>
    </div>
  </footer>
</template>

<script setup>
import { BookOpen, ArrowUpRight } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>
