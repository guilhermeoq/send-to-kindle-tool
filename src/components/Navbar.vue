<template>
  <header class="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
      <!-- Brand -->
      <a
        href="#"
        class="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div class="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
          <BookOpen class="h-4 w-4" />
        </div>
        <div class="flex items-center gap-2">
          <span class="font-semibold tracking-tight text-sm text-foreground">
            {{ t('nav.brand') }}
          </span>
          <span class="hidden sm:inline-flex">
            <Badge variant="secondary" size="sm" class="font-mono">
              v2.0
            </Badge>
          </span>
        </div>
      </a>

      <!-- Center anchor navigation (desktop) -->
      <nav class="hidden md:flex items-center gap-6 text-xs font-medium text-muted-foreground">
        <a href="#how-it-works" class="transition-colors hover:text-foreground">
          {{ t('howItWorks.title') }}
        </a>
        <a href="#fixes" class="transition-colors hover:text-foreground">
          {{ t('fixes.badge') }}
        </a>
        <a href="#privacy" class="transition-colors hover:text-foreground">
          {{ t('privacy.badge') }}
        </a>
        <a href="#faq" class="transition-colors hover:text-foreground">
          {{ t('faq.badge') }}
        </a>
      </nav>

      <!-- Right actions -->
      <div class="flex items-center gap-1.5">
        <Button
          as="a"
          href="https://www.amazon.com/sendtokindle"
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
          class="!hidden lg:!inline-flex text-muted-foreground hover:text-foreground"
        >
          <span>Send to Kindle</span>
          <ArrowUpRight class="h-3.5 w-3.5" />
        </Button>

        <div class="hidden lg:flex items-center h-4 mx-1">
          <Separator orientation="vertical" />
        </div>

        <!-- Language toggle -->
        <Button
          variant="outline"
          size="sm"
          @click="toggleLang"
          :title="t('nav.switchLang')"
          class="font-mono"
        >
          <Languages class="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
          <span>{{ currentLang.toUpperCase() }}</span>
        </Button>

        <!-- Theme toggle -->
        <Button
          variant="ghost"
          size="icon-sm"
          @click="toggleTheme"
          :title="t('nav.toggleTheme')"
          aria-label="Toggle theme"
          class="text-muted-foreground hover:text-foreground"
        >
          <Sun v-if="isDark" class="h-4 w-4" />
          <Moon v-else class="h-4 w-4" />
        </Button>

        <!-- GitHub repository -->
        <Button
          as="a"
          href="https://github.com/guilhermeoq/send-to-kindle-tool"
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="icon-sm"
          title="GitHub Repository"
          aria-label="GitHub Repository"
          class="text-muted-foreground hover:text-foreground"
        >
          <Github class="h-4 w-4" />
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { BookOpen, ArrowUpRight, Languages, Sun, Moon, Github } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Separator from '@/components/ui/Separator.vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'

const { t, currentLang, toggleLang } = useI18n()
const { isDark, toggleTheme } = useTheme()
</script>
