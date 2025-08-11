<template>
  <input :value="modelValue" class="input" v-bind="$attrs" @input="onInput" />
</template>
<script setup lang="ts">
const props = defineProps<{ modelValue?: string | number }>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: string | number): void
}>()

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>
