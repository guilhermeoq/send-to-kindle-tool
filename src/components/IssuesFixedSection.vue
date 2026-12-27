<template>
  <section id="fixes" class="book-double-rule py-14 sm:py-16">
    <div class="max-w-5xl mx-auto px-5 sm:px-8">
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-rule">
        <div>
          <div class="flex items-center gap-2.5 mb-2">
            <span class="h-[1px] w-5 bg-bookmark shrink-0" aria-hidden="true" />
            <span class="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              {{ t('fixes.badge') }}
            </span>
          </div>
          <h2 class="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-ink leading-tight">
            {{ t('fixes.title') }}
          </h2>
        </div>
        <p class="text-sm text-ink-muted max-w-sm leading-relaxed">
          {{ t('fixes.subtitle') }}
        </p>
      </div>

      <!-- 2x2 Ruled Errata Sheet -->
      <div class="divide-y divide-rule border-b border-rule">
        <!-- Row 1 -->
        <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-rule">
          <!-- Errata 01: UTF-8 -->
          <article class="py-8 md:pr-9 flex flex-col justify-between">
            <div>
              <div class="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                § 01 · UTF-8 Encoding
              </div>
              <h3 class="text-lg font-semibold tracking-[-0.015em] text-ink mb-2">
                {{ t('fixes.issue1Title') }}
              </h3>
              <p class="text-sm text-ink-muted leading-[1.7]">
                {{ t('fixes.issue1Desc') }}
              </p>
            </div>
            <div class="mt-5 border-l-2 border-l-bookmark bg-linen/55 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
              <span class="text-crimson line-through">â€œOlá mundoâ€</span>
              <ArrowRight class="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              <span class="text-library font-medium">“Olá mundo”</span>
            </div>
          </article>

          <!-- Errata 02: Body ID -->
          <article class="py-8 md:pl-9 flex flex-col justify-between">
            <div>
              <div class="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                § 02 · NCX &amp; Spine Links
              </div>
              <h3 class="text-lg font-semibold tracking-[-0.015em] text-ink mb-2">
                {{ t('fixes.issue2Title') }}
              </h3>
              <p class="text-sm text-ink-muted leading-[1.7]">
                {{ t('fixes.issue2Desc') }}
              </p>
            </div>
            <div class="mt-5 border-l-2 border-l-bookmark bg-linen/55 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
              <span class="text-crimson line-through">chapter1.xhtml#bodyID</span>
              <ArrowRight class="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              <span class="text-library font-medium">chapter1.xhtml</span>
            </div>
          </article>
        </div>

        <!-- Row 2 -->
        <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-rule">
          <!-- Errata 03: Language Metadata -->
          <article class="py-8 md:pr-9 flex flex-col justify-between">
            <div>
              <div class="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                § 03 · OPF Metadata
              </div>
              <h3 class="text-lg font-semibold tracking-[-0.015em] text-ink mb-2">
                {{ t('fixes.issue3Title') }}
              </h3>
              <p class="text-sm text-ink-muted leading-[1.7]">
                {{ t('fixes.issue3Desc') }}
              </p>
            </div>
            <div class="mt-5 border-l-2 border-l-library bg-linen/55 px-3.5 py-2.5 font-mono text-xs">
              <span class="text-ink-muted">&lt;dc:language&gt;</span><span class="text-library font-medium">pt-BR</span><span class="text-ink-muted">&lt;/dc:language&gt;</span>
            </div>
          </article>

          <!-- Errata 04: Stray Images -->
          <article class="py-8 md:pl-9 flex flex-col justify-between">
            <div>
              <div class="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                § 04 · XHTML Cleanup
              </div>
              <h3 class="text-lg font-semibold tracking-[-0.015em] text-ink mb-2">
                {{ t('fixes.issue4Title') }}
              </h3>
              <p class="text-sm text-ink-muted leading-[1.7]">
                {{ t('fixes.issue4Desc') }}
              </p>
            </div>
            <div class="mt-5 border-l-2 border-l-bookmark bg-linen/55 px-3.5 py-2.5 font-mono text-xs flex flex-wrap items-center gap-2">
              <span class="text-crimson line-through">&lt;img alt="" /&gt;</span>
              <ArrowRight class="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              <span class="text-library font-medium">{{ t('fixes.issue4After') }}</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>
