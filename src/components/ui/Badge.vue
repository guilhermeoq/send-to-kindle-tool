<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'secondary', 'outline', 'destructive', 'info', 'success', 'warning'].includes(v)
  },
  size: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'sm'].includes(v)
  }
})

const baseClasses =
  'inline-flex items-center gap-1 rounded-[2px] border font-mono uppercase tracking-[0.06em] font-medium transition-colors'

const sizeMap = {
  default: 'px-2 py-0.5 text-[11px]',
  sm: 'px-1.5 py-0.5 text-[10px] leading-none'
}

const variantMap = {
  default: 'border-ink/20 bg-ink text-paper',
  secondary: 'border-rule bg-linen text-ink-muted',
  outline: 'border-rule bg-transparent text-ink-muted',
  destructive: 'border-crimson/35 bg-crimson/10 text-crimson',
  info: 'border-rule bg-surface text-ink-muted',
  success: 'border-library/35 bg-library/10 text-library',
  warning: 'border-bookmark/35 bg-bookmark/10 text-bookmark'
}

const badgeClasses = computed(() => [
  baseClasses,
  sizeMap[props.size] || sizeMap.default,
  variantMap[props.variant] || variantMap.default
])
</script>
