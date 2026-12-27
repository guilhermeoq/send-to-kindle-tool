<template>
  <footer class="book-double-rule bg-paper py-12">
    <div class="max-w-5xl mx-auto px-5 sm:px-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-rule">
        <!-- Colophon Mark -->
        <div class="flex items-center gap-2">
          <BookOpen class="h-4 w-4 text-bookmark stroke-[1.75]" />
          <span class="text-sm font-semibold tracking-[-0.01em] text-ink">
            Send to Kindle <span class="text-bookmark">Fixer</span>
          </span>
        </div>

        <!-- Colophon Links -->
        <div class="flex flex-wrap items-center gap-5 text-xs font-medium text-ink-muted">
          <a
            href="https://www.amazon.com/sendtokindle"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 hover:text-bookmark transition-colors"
          >
            <span>{{ t('footer.amazonLink') }}</span>
            <ArrowUpRight class="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/guilhermeoq/send-to-kindle-tool"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 hover:text-bookmark transition-colors"
          >
            <span>{{ t('footer.githubLink') }}</span>
            <ArrowUpRight class="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <!-- Legal Colophon Note -->
      <p class="pt-6 text-xs text-ink-subtle max-w-2xl leading-relaxed">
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
