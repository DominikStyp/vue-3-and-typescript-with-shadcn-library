<template>
  <button
    :class="['btn', variantClass, sizeClass]"
    v-bind="$attrs"
    @click="$emit('click', $event)"
    type="button"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ variant?: 'default'|'secondary'|'ghost', size?: 'sm'|'md'|'lg' }>(), {
  variant: 'default',
  size: 'md'
})
defineEmits<{ (e:'click', ev: MouseEvent): void }>()

const variantClass = computed(() => ({
  default: '',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost'
})[props.variant])

const sizeClass = computed(() => ({
  sm: 'h-8 px-3 text-xs rounded-xl',
  md: '',
  lg: 'h-10 px-6 text-base rounded-2xl'
})[props.size])
</script>
