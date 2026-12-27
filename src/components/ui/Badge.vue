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
  'inline-flex items-center gap-1.5 rounded-md border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'

const sizeMap = {
  default: 'px-2.5 py-0.5 text-xs',
  sm: 'h-5 px-1.5 text-[11px] leading-none'
}

const variantMap = {
  default: 'border-transparent bg-primary text-primary-foreground shadow-sm',
  secondary: 'border-transparent bg-secondary text-secondary-foreground',
  outline: 'border-border text-foreground bg-transparent',
  destructive: 'border-destructive/30 bg-destructive/15 text-red-600 dark:text-red-400',
  info: 'border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400',
  success: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  warning: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400'
}

const badgeClasses = computed(() => [
  baseClasses,
  sizeMap[props.size] || sizeMap.default,
  variantMap[props.variant] || variantMap.default
])
</script>
