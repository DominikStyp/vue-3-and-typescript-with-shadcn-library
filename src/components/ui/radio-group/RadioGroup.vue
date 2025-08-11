<template>
  <div role="radiogroup" :aria-labelledby="ariaLabelledby" class="grid gap-2">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, provide, watch } from 'vue'
import { radioGroupKey } from './context'

const props = withDefaults(defineProps<{
  modelValue?: string
  name?: string
  ariaLabelledby?: string
}>(), { name: 'rg', ariaLabelledby: undefined })

const emit = defineEmits<{ (e:'update:modelValue', v:string): void }>()

const value = ref(props.modelValue)
watch(() => props.modelValue, v => { value.value = v })

provide(radioGroupKey, {
  value,
  setValue: (v: string) => {
    value.value = v
    emit('update:modelValue', v)
  },
  name: props.name!
})
</script>
