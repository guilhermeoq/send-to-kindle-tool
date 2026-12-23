<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground">
    <!-- Navbar -->
    <Navbar />

    <!-- Main Content -->
    <main class="flex-1">
      <!-- Hero & Drag-and-Drop Uploader -->
      <HeroDropzone @files-selected="handleFilesSelected" />

      <!-- Active Processing & Results Workspace -->
      <section v-if="fileList.length > 0" class="pb-16 max-w-4xl mx-auto px-4 sm:px-6">
        <Card class="overflow-hidden">
          <!-- Card Header -->
          <div class="px-5 py-4 sm:px-6 sm:py-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2.5">
                <h3 class="text-base font-semibold tracking-tight text-foreground">
                  {{ t('process.title') }}
                </h3>
                <Badge variant="secondary" size="sm" class="font-mono">
                  {{ fileList.length }}
                </Badge>
              </div>
              <p class="text-xs text-muted-foreground mt-1">
                {{ isProcessingAny ? t('process.processingAll') : t('process.doneAll') }}
              </p>
            </div>

            <!-- Batch Action Buttons -->
            <div class="flex items-center gap-2">
              <Button
                v-if="completedCount > 1"
                size="sm"
                @click="downloadAllZip"
                :disabled="isZipping || isProcessingAny"
              >
                <Loader2 v-if="isZipping" class="h-3.5 w-3.5 animate-spin" />
                <Archive v-else class="h-3.5 w-3.5" />
                <span>{{ isZipping ? t('process.preparingZip') : t('process.downloadAll') }}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                @click="clearAllFiles"
              >
                <RotateCcw class="h-3.5 w-3.5" />
                <span>{{ t('process.clearAll') }}</span>
              </Button>
            </div>
          </div>

          <!-- Progress Bar -->
          <div v-if="isProcessingAny" class="px-5 pt-4 sm:px-6">
            <div class="flex items-center justify-between text-xs text-muted-foreground mb-1.5 font-mono">
              <span>{{ t('process.processingAll') }}</span>
              <span>{{ progressPercent }}%</span>
            </div>
            <Progress :value="progressPercent" />
          </div>

          <!-- File Cards List -->
          <div class="p-4 sm:p-6 space-y-2.5">
            <FileCard
              v-for="item in fileList"
              :key="item.id"
              :file-item="item"
              @download="downloadSingle"
              @remove="removeFile"
            />
          </div>

          <!-- Card Footer Reminder -->
          <div class="px-5 py-3.5 sm:px-6 border-t border-border bg-muted/40 flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <span>{{ t('process.recheckTip') }}</span>
            <a
              href="https://www.amazon.com/sendtokindle"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              <span>amazon.com/sendtokindle</span>
              <ExternalLink class="h-3 w-3" />
            </a>
          </div>
        </Card>
      </section>

      <!-- Landing Page Sections -->
      <HowItWorks />
      <IssuesFixedSection />
      <PrivacySection />
      <FaqSection />
    </main>

    <!-- Footer -->
    <Footer />

    <!-- Language Selector Dialog -->
    <LanguageModal
      :is-open="languageModalState.isOpen"
      :modal-data="languageModalState.data"
      @resolve="onResolveLanguageModal"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { Archive, RotateCcw, Loader2, ExternalLink } from 'lucide-vue-next'

import Navbar from '@/components/Navbar.vue'
import HeroDropzone from '@/components/HeroDropzone.vue'
import FileCard from '@/components/FileCard.vue'
import HowItWorks from '@/components/HowItWorks.vue'
import IssuesFixedSection from '@/components/IssuesFixedSection.vue'
import PrivacySection from '@/components/PrivacySection.vue'
import FaqSection from '@/components/FaqSection.vue'
import Footer from '@/components/Footer.vue'
import LanguageModal from '@/components/LanguageModal.vue'

import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Progress from '@/components/ui/Progress.vue'

import { EPUBBook, downloadBlob, createBatchZip } from '@/services/epubFixer'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'

const { t } = useI18n()
const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
})

const fileList = ref([])
const isZipping = ref(false)

const languageModalState = ref({
  isOpen: false,
  data: { filename: '', current: 'en' },
  resolver: null
})

const isProcessingAny = computed(() => {
  return fileList.value.some(f => f.status === 'processing')
})

const completedCount = computed(() => {
  return fileList.value.filter(f => f.status === 'fixed' || f.status === 'repacked').length
})

const progressPercent = computed(() => {
  if (fileList.value.length === 0) return 0
  const done = fileList.value.filter(f => f.status !== 'processing').length
  return Math.round((done / fileList.value.length) * 100)
})

const triggerSuccessConfetti = () => {
  try {
    confetti({
      particleCount: 45,
      spread: 55,
      origin: { y: 0.8 },
      colors: ['#2563eb', '#3b82f6', '#60a5fa', '#10b981']
    })
  } catch (e) {
    // Graceful fallback if confetti blocked
  }
}

const promptBookLanguageAsync = (filename, currentLang) => {
  return new Promise((resolve) => {
    languageModalState.value = {
      isOpen: true,
      data: { filename, current: currentLang },
      resolver: resolve
    }
  })
}

const onResolveLanguageModal = (selectedCode) => {
  if (languageModalState.value.resolver) {
    languageModalState.value.resolver(selectedCode)
  }
  languageModalState.value.isOpen = false
  languageModalState.value.resolver = null
}

const handleFilesSelected = async (newFiles) => {
  const initialItems = newFiles.map(file => ({
    id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    name: file.name,
    size: file.size,
    status: 'processing',
    problems: [],
    errorMsg: '',
    blob: null,
    outputFilename: '',
    rawFile: file
  }))

  fileList.value.unshift(...initialItems)

  for (const item of initialItems) {
    await processSingleEpub(item)
  }
}

const processSingleEpub = async (item) => {
  const target = fileList.value.find(f => f.id === item.id) || item
  try {
    target.status = 'processing'
    console.log('[S2K] Processing:', item.name)

    const epub = new EPUBBook()
    await epub.readEPUB(item.rawFile)
    console.log('[S2K] Read successfully:', item.name, 'total files:', Object.keys(epub.files).length)

    epub.fixBodyIdLink()
    await epub.fixBookLanguage(async ({ reason, current }) => {
      console.log('[S2K] Prompting language for:', item.name, 'current:', current)
      return await promptBookLanguageAsync(item.name, current)
    })
    epub.fixStrayIMG()
    epub.fixEncoding()

    const outputBlob = await epub.writeEPUB()
    console.log('[S2K] Write finished:', item.name, 'problems:', epub.fixedProblems.length)
    target.blob = outputBlob
    target.problems = [...epub.fixedProblems]

    if (epub.fixedProblems.length > 0) {
      target.status = 'fixed'
      target.outputFilename = `(fixed) ${item.name}`
    } else {
      target.status = 'repacked'
      target.outputFilename = `(repacked) ${item.name}`
    }
  } catch (err) {
    console.error('[S2K] Error processing EPUB:', item.name, err)
    target.status = 'error'
    target.errorMsg = err?.message || t('process.sysError')
  }
}

const downloadSingle = (item) => {
  if (item.blob && item.outputFilename) {
    downloadBlob(item.blob, item.outputFilename)
    triggerSuccessConfetti()
  }
}

const downloadAllZip = async () => {
  isZipping.value = true
  try {
    const validFiles = fileList.value.filter(f => f.blob && f.outputFilename)
    const zipBlob = await createBatchZip(validFiles)
    downloadBlob(zipBlob, 'fixed-epubs.zip')
    triggerSuccessConfetti()
  } catch (err) {
    console.error('Error creating batch zip:', err)
  } finally {
    isZipping.value = false
  }
}

const removeFile = (id) => {
  fileList.value = fileList.value.filter(f => f.id !== id)
}

const clearAllFiles = () => {
  fileList.value = []
}
</script>
