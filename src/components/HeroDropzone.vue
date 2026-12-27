<template>
  <section class="pt-8 pb-14 sm:pt-12 sm:pb-20">
    <div class="max-w-5xl mx-auto px-5 sm:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Left Folio: Editorial Title Page & Proofreader's Specimen -->
        <div class="lg:col-span-7">
          <!-- Editorial Kicker with Fine Rule -->
          <div class="flex items-center gap-3 mb-5">
            <span class="h-[1px] w-7 bg-bookmark shrink-0" aria-hidden="true" />
            <span class="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              {{ t('hero.badge') }}
            </span>
          </div>

          <!-- Display Headline -->
          <h1 class="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink mb-5">
            {{ t('hero.titlePrefix') }}
            <span class="text-bookmark">{{ t('hero.titleHighlight') }}</span>
            {{ t('hero.titleSuffix') }}
          </h1>

          <!-- Preface Lead Copy -->
          <p class="text-[15px] sm:text-base text-ink-muted leading-[1.7] max-w-[54ch] mb-8">
            {{ t('hero.subtitle') }}
          </p>

          <!-- Printed Book Page Specimen (Before / Repaired) -->
          <div class="max-w-lg border border-rule bg-surface rounded-[3px] overflow-hidden">
            <div class="flex items-center justify-between px-4 py-2 border-b border-rule bg-linen/50 text-[11px] font-mono text-ink-subtle">
              <span class="uppercase tracking-[0.1em]">{{ t('hero.specimenLabel') }}</span>
              <span>XML · UTF-8</span>
            </div>

            <div class="divide-y divide-rule/80">
              <!-- Broken Mojibake Row -->
              <div class="px-4 py-3 flex items-baseline gap-3">
                <span class="font-mono text-[10px] uppercase tracking-[0.08em] text-crimson w-16 shrink-0">
                  {{ t('hero.specimenBefore') }}
                </span>
                <p class="font-mono text-xs text-ink-muted line-through decoration-crimson/70 leading-relaxed">
                  {{ t('hero.specimenQuoteBroken') }}
                </p>
              </div>

              <!-- Crisp Repaired Book Row -->
              <div class="px-4 py-3.5 flex items-baseline gap-3 bg-surface">
                <span class="font-mono text-[10px] uppercase tracking-[0.08em] text-library w-16 shrink-0">
                  {{ t('hero.specimenAfter') }}
                </span>
                <p class="text-[15px] font-medium text-ink leading-snug">
                  {{ t('hero.specimenQuoteFixed') }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Folio: Bookbinder's Manuscript Dropzone -->
        <div class="lg:col-span-5">
          <div class="rounded-[3px] border border-rule bg-surface p-3 shadow-[0_1px_3px_rgba(31,27,24,0.05)]">
            <!-- Ex-Libris Index Strip -->
            <div class="flex items-center justify-between px-1.5 pb-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
              <span>{{ t('hero.plateHeading') }}</span>
              <span>.EPUB</span>
            </div>

            <!-- Interactive Manuscript Drop Tray -->
            <div
              role="button"
              tabindex="0"
              :aria-label="t('hero.selectFilesBtn')"
              @dragenter.prevent="onDragEnter"
              @dragover.prevent="onDragOver"
              @dragleave.prevent="onDragLeave"
              @drop.prevent="onDrop"
              @click="triggerFilePicker"
              @keydown.enter.prevent="triggerFilePicker"
              @keydown.space.prevent="triggerFilePicker"
              :class="[
                'relative rounded-[2px] border border-dashed px-6 py-10 sm:py-12 text-center cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bookmark/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                isDragging
                  ? 'border-bookmark bg-bookmark/[0.06]'
                  : 'border-rule bg-paper/70 hover:border-bookmark/70 hover:bg-paper'
              ]"
            >
              <input
                ref="fileInputRef"
                type="file"
                accept=".epub"
                multiple
                class="hidden"
                @change="onFileChange"
              />

              <div class="flex flex-col items-center">
                <div
                  :class="[
                    'mb-4 flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors',
                    isDragging
                      ? 'border-bookmark bg-bookmark text-bookmark-foreground'
                      : 'border-rule bg-surface text-bookmark'
                  ]"
                >
                  <Upload v-if="isDragging" class="h-5 w-5 stroke-[1.75]" />
                  <BookMarked v-else class="h-5 w-5 stroke-[1.75]" />
                </div>

                <h2 class="text-lg font-semibold text-ink tracking-[-0.015em] mb-1">
                  {{ isDragging ? t('hero.dropActive') : t('hero.dropTitle') }}
                </h2>
                <p class="text-xs text-ink-muted mb-6">
                  {{ t('hero.dropSubtitle') }}
                </p>

                <Button variant="bookmark" size="default" class="pointer-events-none">
                  <FileUp class="h-4 w-4 stroke-[1.75]" />
                  <span>{{ t('hero.selectFilesBtn') }}</span>
                </Button>
              </div>
            </div>

            <!-- Quiet Footnotes -->
            <div class="pt-3 px-1.5 space-y-1.5 text-[11px] text-ink-subtle">
              <div class="flex items-center gap-2">
                <Files class="h-3.5 w-3.5 text-ink-muted shrink-0 stroke-[1.75]" />
                <span>{{ t('hero.multipleHint') }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Lock class="h-3.5 w-3.5 text-library shrink-0 stroke-[1.75]" />
                <span>{{ t('hero.privacyBadge') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { BookMarked, Upload, FileUp, Files, Lock } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits(['files-selected'])
const { t } = useI18n()

const fileInputRef = ref(null)
const isDragging = ref(false)
let dragCounter = 0

const triggerFilePicker = () => {
  if (fileInputRef.value) {
    fileInputRef.value.click()
  }
}

const onDragEnter = () => {
  dragCounter++
  isDragging.value = true
}

const onDragOver = () => {
  isDragging.value = true
}

const onDragLeave = () => {
  dragCounter = Math.max(0, dragCounter - 1)
  if (dragCounter === 0) {
    isDragging.value = false
  }
}

const onFileChange = (e) => {
  const files = Array.from(e.target.files || []).filter(f => f.name.toLowerCase().endsWith('.epub'))
  if (files.length > 0) {
    emit('files-selected', files)
  }
  e.target.value = ''
}

const onDrop = (e) => {
  dragCounter = 0
  isDragging.value = false
  const files = Array.from(e.dataTransfer.files || []).filter(f => f.name.toLowerCase().endsWith('.epub'))
  if (files.length > 0) {
    emit('files-selected', files)
  }
}
</script>
