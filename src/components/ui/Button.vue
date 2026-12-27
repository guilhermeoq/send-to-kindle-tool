<template>
  <component
    :is="as"
    :type="as === 'button' ? type : undefined"
    :class="buttonClasses"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  as: {
    type: String,
    default: 'button'
  },
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'bookmark', 'library', 'outline', 'secondary', 'ghost', 'destructive', 'link'].includes(v)
  },
  size: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'sm', 'lg', 'icon', 'icon-sm'].includes(v)
  }
})

const baseClasses =
  'inline-flex items-center justify-center whitespace-nowrap rounded-[3px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bookmark/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0'

const variantMap = {
  default: 'bg-ink text-paper hover:bg-ink/90',
  bookmark: 'bg-bookmark text-bookmark-foreground hover:bg-bookmark/90',
  library: 'bg-library text-library-foreground hover:bg-library/90',
  outline: 'border border-rule bg-surface text-ink hover:bg-linen',
  secondary: 'bg-linen text-ink hover:bg-rule/60',
  ghost: 'text-ink-muted hover:text-ink hover:bg-linen/70',
  destructive: 'bg-crimson text-crimson-foreground hover:bg-crimson/90',
  link: 'text-bookmark underline-offset-4 hover:underline'
}

const sizeMap = {
  default: 'h-10 px-4 py-2 gap-2',
  sm: 'h-8 px-3 text-xs gap-1.5',
  lg: 'h-11 px-6 text-sm gap-2',
  icon: 'h-9 w-9',
  'icon-sm': 'h-8 w-8'
}

const buttonClasses = computed(() => [
  baseClasses,
  variantMap[props.variant] || variantMap.default,
  sizeMap[props.size] || sizeMap.default
])
</script>
