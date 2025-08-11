<template>
  <label class="label" :for="forId"><slot /></label>
</template>
<script setup lang="ts">
const props = defineProps<{ for?: string }>()
const forId = props.for
</script>
