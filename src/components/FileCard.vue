<template>
  <div
    :class="[
      'relative px-5 py-4 sm:px-6 transition-colors border-l-[3px]',
      fileItem.status === 'fixed'
        ? 'border-l-library bg-surface'
        : fileItem.status === 'repacked'
        ? 'border-l-ink-subtle bg-surface'
        : fileItem.status === 'processing'
        ? 'border-l-bookmark bg-surface'
        : 'border-l-crimson bg-crimson/[0.04]'
    ]"
  >
    <!-- Primary Ledger Row -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
      <div class="flex items-start sm:items-center gap-3.5 min-w-0">
        <!-- Minimal Status Glyph -->
        <div class="mt-0.5 sm:mt-0 shrink-0">
          <Loader2 v-if="fileItem.status === 'processing'" class="h-4 w-4 text-bookmark animate-spin" />
          <CheckCircle2 v-else-if="fileItem.status === 'fixed'" class="h-4 w-4 text-library stroke-[1.75]" />
          <BookCheck v-else-if="fileItem.status === 'repacked'" class="h-4 w-4 text-ink-muted stroke-[1.75]" />
          <AlertTriangle v-else class="h-4 w-4 text-crimson stroke-[1.75]" />
        </div>

        <!-- Book Title & Colophon Metadata -->
        <div class="min-w-0 flex-1">
          <h4 class="text-sm sm:text-[15px] font-semibold text-ink truncate leading-snug">
            {{ fileItem.name }}
          </h4>
          <div class="flex flex-wrap items-center gap-2 mt-1">
            <span class="font-mono text-[11px] text-ink-subtle">
              {{ formatSize(fileItem.size) }}
            </span>
            <Badge :variant="statusBadgeVariant" size="sm">
              {{ statusLabel }}
            </Badge>
            <span
              v-if="fileItem.problems && fileItem.problems.length > 0"
              class="text-xs text-ink-muted"
            >
              {{ fileItem.problems.length }} {{ t('process.fixesApplied') }}
            </span>
          </div>
        </div>
      </div>

      <!-- Entry Actions -->
      <div class="flex items-center gap-1.5 self-end sm:self-center shrink-0">
        <Button
          v-if="fileItem.blob"
          variant="default"
          size="sm"
          @click="emit('download', fileItem)"
        >
          <Download class="h-3.5 w-3.5" />
          <span>{{ t('process.downloadSingle') }}</span>
        </Button>

        <Button
          v-if="fileItem.problems && fileItem.problems.length > 0"
          variant="outline"
          size="icon-sm"
          @click="showDetails = !showDetails"
          :aria-expanded="showDetails"
          :title="showDetails ? t('process.hideDetails') : t('process.showDetails')"
        >
          <ChevronUp v-if="showDetails" class="h-4 w-4" />
          <ChevronDown v-else class="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon-sm"
          @click="emit('remove', fileItem.id)"
          :title="t('process.removeFile')"
          :aria-label="t('process.removeFile')"
          class="text-ink-subtle hover:text-crimson"
        >
          <Trash2 class="h-4 w-4" />
        </Button>
      </div>
    </div>

    <!-- Expandable Proofreader's Inspection Notes -->
    <div
      v-if="showDetails && fileItem.problems && fileItem.problems.length > 0"
      class="mt-3.5 pt-3 border-t border-rule/70 pl-7 space-y-1.5"
    >
      <div
        v-for="(prob, idx) in fileItem.problems"
        :key="idx"
        class="flex items-start gap-2 text-xs text-ink-muted leading-relaxed"
      >
        <Check class="h-3.5 w-3.5 text-library shrink-0 mt-0.5 stroke-[2]" />
        <span>{{ currentLang === 'pt' ? prob.summary : prob.summaryEn }}</span>
      </div>
    </div>

    <!-- Error Notice -->
    <div
      v-else-if="fileItem.status === 'error'"
      class="mt-3 pt-3 border-t border-crimson/25 pl-7 text-xs text-crimson leading-relaxed"
    >
      {{ fileItem.errorMsg || t('process.sysError') }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Loader2,
  CheckCircle2,
  BookCheck,
  AlertTriangle,
  Download,
  ChevronDown,
  ChevronUp,
  Trash2,
  Check
} from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  fileItem: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['download', 'remove'])
const { t, currentLang } = useI18n()

const showDetails = ref(false)

const statusBadgeVariant = computed(() => {
  switch (props.fileItem.status) {
    case 'fixed':
      return 'success'
    case 'repacked':
      return 'info'
    case 'processing':
      return 'warning'
    case 'error':
      return 'destructive'
    default:
      return 'secondary'
  }
})

const statusLabel = computed(() => {
  switch (props.fileItem.status) {
    case 'processing':
      return t('process.processingItem')
    case 'fixed':
      return t('process.fixedTitle')
    case 'repacked':
      return t('process.repackedTitle')
    case 'error':
      return t('process.errorTitle')
    default:
      return ''
  }
})

function formatSize(bytes) {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}
</script>
