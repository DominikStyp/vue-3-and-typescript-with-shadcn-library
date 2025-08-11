<template>
  <span :class="['badge', variantClass]"><slot /></span>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ variant?: 'default' | 'secondary' }>(), { variant: 'default' })
const variantClass = computed(() => ({
  default: '',
  secondary: 'badge-secondary'
})[props.variant])
</script>
