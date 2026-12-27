<template>
  <div
    v-if="isOpen"
    @click.self="onFallback"
    role="dialog"
    aria-modal="true"
    :aria-label="t('langModal.title')"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/45 dark:bg-black/70 backdrop-blur-[2px] animate-fade-in"
  >
    <div
      class="relative w-full max-w-md rounded-[3px] border border-rule border-t-[3px] border-t-bookmark bg-surface p-6 shadow-xl text-left animate-sheet-in"
    >
      <!-- Close Button -->
      <button
        @click="onFallback"
        type="button"
        class="absolute right-4 top-4 rounded-[2px] p-1 text-ink-subtle hover:text-ink hover:bg-linen transition-colors focus:outline-none focus:ring-2 focus:ring-bookmark/60"
        :title="t('langModal.close')"
        :aria-label="t('langModal.close')"
      >
        <X class="h-4 w-4" />
      </button>

      <!-- Catalog Sheet Header -->
      <div class="pr-6 mb-4">
        <div class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bookmark mb-1.5">
          <Globe class="h-3.5 w-3.5" />
          <span>OPF · dc:language</span>
        </div>
        <h3 class="text-lg font-semibold tracking-[-0.015em] text-ink leading-snug">
          {{ t('langModal.title') }}
        </h3>
        <p class="text-xs text-ink-muted leading-relaxed mt-1.5">
          {{ t('langModal.desc', { filename: modalData.filename, lang: modalData.current || 'n/a' }) }}
        </p>
      </div>

      <!-- Book Filename Banner -->
      <div class="mb-5 rounded-[2px] border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink truncate">
        {{ modalData.filename }}
      </div>

      <!-- Suggested Languages -->
      <div class="mb-4">
        <label class="block text-xs font-medium text-ink mb-2">
          {{ t('langModal.commonLangs') }}
        </label>
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="(label, code) in commonLangs"
            :key="code"
            type="button"
            @click="selectedCode = code"
            :class="[
              'px-2.5 py-1.5 rounded-[2px] text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bookmark/60',
              selectedCode === code
                ? 'bg-ink text-paper border-ink'
                : 'bg-paper text-ink-muted border-rule hover:bg-linen hover:text-ink'
            ]"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <!-- Custom RFC 5646 Input -->
      <div class="mb-6">
        <label for="lang-code-input" class="block text-xs font-medium text-ink mb-1.5">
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

      <!-- Footer Actions -->
      <div class="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-3 border-t border-rule">
        <Button variant="outline" size="sm" @click="onFallback">
          {{ t('langModal.fallback') }}
        </Button>
        <Button variant="bookmark" size="sm" @click="onConfirm">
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
