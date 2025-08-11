<template>
  <Card class="border shadow-sm mt-4">
    <CardHeader>
      <div class="flex items-center justify-between gap-3">
        <div>
          <CardTitle>{{ title }}</CardTitle>
          <CardDescription>{{ description }}</CardDescription>
        </div>
        <Button variant="secondary" size="sm" @click="copyJson">
          <span v-if="!copied">Copy</span>
          <span v-else>Copied</span>
        </Button>
      </div>
    </CardHeader>
    <CardContent>
      <pre class="whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm font-mono overflow-auto min-h-[120px]">{{ formatted }}</pre>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const props = withDefaults(defineProps<{
  json: string
  title?: string
  description?: string
}>(), {
  title: 'Schedule JSON preview',
  description: 'This is what would be sent back to the controller for persistence.'
})

const formatted = computed(() => {
  // If it's already pretty, show as-is; otherwise try to pretty-print.
  try {
    const parsed = JSON.parse(props.json)
    return JSON.stringify(parsed, null, 2)
  } catch {
    return props.json || ''
  }
})

const copied = ref(false)
async function copyJson() {
  try {
    await navigator.clipboard.writeText(formatted.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1200)
  } catch {/* ignore */}
}
</script>
