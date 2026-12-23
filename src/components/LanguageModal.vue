<template>
  <div
    v-if="isOpen"
    @click.self="onFallback"
    role="dialog"
    aria-modal="true"
    :aria-label="t('langModal.title')"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in"
  >
    <div
      class="relative w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-lg text-left animate-dialog-in"
    >
      <!-- Close Button (shadcn DialogClose) -->
      <button
        @click="onFallback"
        type="button"
        class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 p-1 text-muted-foreground hover:text-foreground"
        :title="t('langModal.close')"
        :aria-label="t('langModal.close')"
      >
        <X class="h-4 w-4" />
      </button>

      <!-- Dialog Header -->
      <div class="flex flex-col space-y-1.5 pr-6 mb-4">
        <div class="flex items-center gap-2">
          <div class="flex h-7 w-7 items-center justify-center rounded-md border border-blue-500/25 bg-blue-500/10 text-blue-500 dark:text-blue-400">
            <Globe class="h-4 w-4" />
          </div>
          <h3 class="text-base font-semibold leading-none tracking-tight text-foreground">
            {{ t('langModal.title') }}
          </h3>
        </div>
        <p class="text-xs text-muted-foreground leading-relaxed pt-1">
          {{ t('langModal.desc', { filename: modalData.filename, lang: modalData.current || 'n/a' }) }}
        </p>
      </div>

      <!-- Filename indicator -->
      <div class="mb-5 rounded-md border border-border bg-muted/50 px-3 py-2 font-mono text-xs text-foreground truncate">
        {{ modalData.filename }}
      </div>

      <!-- Suggested Language Chips -->
      <div class="mb-4">
        <label class="block text-xs font-medium text-foreground mb-2">
          {{ t('langModal.commonLangs') }}
        </label>
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="(label, code) in commonLangs"
            :key="code"
            type="button"
            @click="selectedCode = code"
            :class="[
              'px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selectedCode === code
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-secondary/50 text-secondary-foreground border-border hover:bg-accent hover:text-accent-foreground'
            ]"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <!-- Custom RFC 5646 Code Input -->
      <div class="mb-6">
        <label for="lang-code-input" class="block text-xs font-medium text-foreground mb-1.5">
          {{ t('langModal.customLabel') }}
        </label>
        <Input
          id="lang-code-input"
          v-model="selectedCode"
          @keydown.enter="onConfirm"
          type="text"
          placeholder="pt-BR, en, es"
          class="font-mono"
        />
      </div>

      <!-- Dialog Footer -->
      <div class="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
        <Button variant="outline" size="sm" @click="onFallback">
          {{ t('langModal.fallback') }}
        </Button>
        <Button size="sm" @click="onConfirm">
          {{ t('langModal.confirm') }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { Globe, X } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  isOpen: Boolean,
  modalData: {
    type: Object,
    default: () => ({ filename: '', current: 'en' })
  }
})

const emit = defineEmits(['resolve'])
const { t } = useI18n()

const selectedCode = ref('pt-BR')

watch(
  () => props.isOpen,
  (newOpen) => {
    if (newOpen) {
      selectedCode.value =
        props.modalData?.current && props.modalData.current !== 'undefined'
          ? props.modalData.current
          : 'pt-BR'
    }
  }
)

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    onFallback()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})

const commonLangs = computed(() => ({
  'pt-BR': t('langModal.langs.pt-BR'),
  pt: t('langModal.langs.pt'),
  en: t('langModal.langs.en'),
  es: t('langModal.langs.es'),
  fr: t('langModal.langs.fr'),
  de: t('langModal.langs.de')
}))

const onConfirm = () => {
  emit('resolve', selectedCode.value.trim() || 'en')
}

const onFallback = () => {
  emit('resolve', 'en')
}
</script>
