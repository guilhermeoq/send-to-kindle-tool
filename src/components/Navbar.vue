<template>
  <div class="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-5 flex items-center justify-end gap-2">
    <!-- Paper / Night Reading Mode -->
    <Button
      variant="outline"
      size="sm"
      @click="toggleTheme"
      :title="t('nav.toggleTheme')"
      aria-label="Toggle reading mode"
      class="text-ink-muted hover:text-ink"
    >
      <Sun v-if="isDark" class="h-3.5 w-3.5 text-bookmark" />
      <Moon v-else class="h-3.5 w-3.5 text-ink-muted" />
      <span>{{ isDark ? t('nav.themePaper') : t('nav.themeNight') }}</span>
    </Button>

    <!-- Language Switch -->
    <Button
      variant="outline"
      size="sm"
      @click="toggleLang"
      :title="t('nav.switchLang')"
      class="font-mono text-xs text-ink-muted hover:text-ink"
    >
      {{ currentLang === 'pt' ? 'PT-BR' : 'EN' }}
    </Button>
  </div>
</template>

<script setup>
import { Sun, Moon } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'

const { t, currentLang, toggleLang } = useI18n()
const { isDark, toggleTheme } = useTheme()
</script>
