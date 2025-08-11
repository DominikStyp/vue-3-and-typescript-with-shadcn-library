<template>
  <input
    :id="id"
    type="radio"
    :name="ctx?.name"
    :value="value"
    :checked="ctx?.value?.value === value"
    class="h-4 w-4 rounded-full border border-gray-300"
    @change="() => ctx?.setValue(value)"
  />
</template>

<script setup lang="ts">
import { inject } from 'vue'
import { radioGroupKey } from './context'

const props = defineProps<{ id?: string; value: string }>()
const ctx = inject(radioGroupKey, null)
</script>
