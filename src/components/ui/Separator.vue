<template>
  <div
    role="separator"
    :aria-orientation="orientation"
    :class="orientation === 'vertical' ? 'h-full w-[1px] bg-border shrink-0' : 'h-[1px] w-full bg-border shrink-0'"
  />
</template>

<script setup>
defineProps({
  orientation: {
    type: String,
    default: 'horizontal',
    validator: (v) => ['horizontal', 'vertical'].includes(v)
  }
})
</script>
