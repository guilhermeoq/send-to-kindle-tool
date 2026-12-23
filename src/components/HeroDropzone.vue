<template>
  <section class="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20">
    <!-- Subtle architectural grid + deep blue radial spotlight -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_65%,transparent_100%)]"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[340px] w-[680px] rounded-full bg-primary/15 blur-[110px]"
    />

    <div class="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
      <!-- Top pill badge -->
      <div class="mb-6 flex justify-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
          <span class="h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span>{{ t('hero.badge') }}</span>
        </div>
      </div>

      <!-- Headline -->
      <h1 class="mx-auto max-w-3xl text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-5">
        {{ t('hero.titlePrefix') }}
        <span class="text-blue-600 dark:text-blue-400">{{ t('hero.titleHighlight') }}</span>
        <br class="hidden sm:inline" />
        {{ t('hero.titleSuffix') }}
      </h1>

      <!-- Subtitle -->
      <p class="mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed mb-10">
        {{ t('hero.subtitle') }}
      </p>

      <!-- Shadcn/UI Framed Dropzone Card -->
      <div class="mx-auto max-w-2xl rounded-xl border border-border bg-card/90 p-2 shadow-sm backdrop-blur-sm">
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
            'relative rounded-lg border border-dashed px-6 py-10 sm:px-10 sm:py-12 transition-all duration-200 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card',
            isDragging
              ? 'border-primary bg-primary/10 ring-2 ring-primary/20'
              : 'border-border bg-background/40 hover:border-primary/60 hover:bg-accent/30'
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
            <!-- Crisp Icon Container -->
            <div
              :class="[
                'mb-4 flex h-12 w-12 items-center justify-center rounded-lg border transition-colors duration-200',
                isDragging
                  ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                  : 'border-border bg-secondary/70 text-blue-600 dark:text-blue-400'
              ]"
            >
              <UploadCloud v-if="isDragging" class="h-6 w-6" />
              <BookOpenCheck v-else class="h-6 w-6" />
            </div>

            <!-- Drop Copy -->
            <h2 class="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-1.5">
              {{ isDragging ? t('hero.dropActive') : t('hero.dropTitle') }}
            </h2>
            <p class="text-xs sm:text-sm text-muted-foreground mb-6">
              {{ t('hero.dropSubtitle') }}
            </p>

            <!-- Primary Shadcn Button -->
            <Button size="default" class="pointer-events-none">
              <FileUp class="h-4 w-4" />
              <span>{{ t('hero.selectFilesBtn') }}</span>
            </Button>

            <!-- Subtle capability metadata -->
            <div class="mt-7 pt-5 border-t border-border/60 w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span class="inline-flex items-center gap-1.5">
                <Files class="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                {{ t('hero.multipleHint') }}
              </span>
              <span class="hidden sm:inline text-border">•</span>
              <span class="inline-flex items-center gap-1.5">
                <ShieldCheck class="h-3.5 w-3.5 text-emerald-500" />
                {{ t('hero.privacyBadge') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { BookOpenCheck, UploadCloud, FileUp, Files, ShieldCheck } from 'lucide-vue-next'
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
