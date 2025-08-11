<template>
  <input
    type="checkbox"
    class="checkbox"
    :id="id"
    :checked="checked"
    @change="onChange"
  />
</template>
<script setup lang="ts">
const props = withDefaults(defineProps<{ id?: string; checked?: boolean }>(), {
  checked: false
})
const emit = defineEmits<{ (e:'update:checked', v:boolean): void }>()

function onChange(e: Event) {
  const t = e.target as HTMLInputElement
  emit('update:checked', t.checked)
}
</script>
