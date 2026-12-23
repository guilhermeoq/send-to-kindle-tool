<template>
  <div
    :class="[
      'rounded-lg border p-4 transition-colors',
      fileItem.status === 'error'
        ? 'border-destructive/40 bg-destructive/5'
        : 'border-border bg-background/60 hover:bg-accent/25'
    ]"
  >
    <!-- Top Row -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
      <div class="flex items-start sm:items-center gap-3 min-w-0">
        <!-- Status Icon Box -->
        <div
          :class="[
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-md border',
            fileItem.status === 'fixed'
              ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-500'
              : fileItem.status === 'repacked'
              ? 'border-blue-500/25 bg-blue-500/10 text-blue-500 dark:text-blue-400'
              : fileItem.status === 'processing'
              ? 'border-amber-500/25 bg-amber-500/10 text-amber-500'
              : 'border-destructive/30 bg-destructive/10 text-red-500 dark:text-red-400'
          ]"
        >
          <Loader2 v-if="fileItem.status === 'processing'" class="h-4 w-4 animate-spin" />
          <CheckCircle2 v-else-if="fileItem.status === 'fixed'" class="h-4 w-4" />
          <FileCheck2 v-else-if="fileItem.status === 'repacked'" class="h-4 w-4" />
          <AlertTriangle v-else class="h-4 w-4" />
        </div>

        <!-- Name & Metadata -->
        <div class="min-w-0 flex-1">
          <h4 class="text-sm font-medium text-foreground truncate leading-snug">
            {{ fileItem.name }}
          </h4>
          <div class="flex flex-wrap items-center gap-2 mt-1">
            <span class="font-mono text-xs text-muted-foreground">
              {{ formatSize(fileItem.size) }}
            </span>
            <Badge :variant="statusBadgeVariant" size="sm">
              {{ statusLabel }}
            </Badge>
            <span
              v-if="fileItem.problems && fileItem.problems.length > 0"
              class="text-xs text-muted-foreground"
            >
              {{ fileItem.problems.length }} {{ t('process.fixesApplied') }}
            </span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-1.5 self-end sm:self-center shrink-0">
        <Button
          v-if="fileItem.blob"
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
          class="text-muted-foreground hover:text-red-500 hover:bg-destructive/10"
        >
          <Trash2 class="h-4 w-4" />
        </Button>
      </div>
    </div>

    <!-- Expandable Fixes Log -->
    <div
      v-if="showDetails && fileItem.problems && fileItem.problems.length > 0"
      class="mt-3.5 pt-3.5 border-t border-border space-y-1.5"
    >
      <div
        v-for="(prob, idx) in fileItem.problems"
        :key="idx"
        class="flex items-start gap-2 rounded-md border border-border/60 bg-muted/50 px-3 py-2 text-xs text-muted-foreground"
      >
        <Check class="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
        <span class="leading-relaxed">{{ currentLang === 'pt' ? prob.summary : prob.summaryEn }}</span>
      </div>
    </div>

    <!-- Error Alert -->
    <div
      v-else-if="fileItem.status === 'error'"
      class="mt-3 pt-3 border-t border-destructive/30 text-xs text-red-600 dark:text-red-400 flex items-center gap-2"
    >
      <AlertTriangle class="h-3.5 w-3.5 shrink-0" />
      <span>{{ fileItem.errorMsg || t('process.sysError') }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Loader2,
  CheckCircle2,
  FileCheck2,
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
