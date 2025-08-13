<script setup lang="ts">
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const model = defineModel<string[]>('days', { default: [] })

const props = defineProps<{ onDayToggle?: (key:string, checked:boolean)=>void }>()

const days = [
  { key: 'mon', label: 'Monday' }, 
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' }, 
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' }, 
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
]

function toggle(key:string, checked:boolean) {
  props.onDayToggle?.(key, checked)
  if (checked) model.value = Array.from(new Set([...model.value, key]))
  else model.value = model.value.filter(k => k !== key)
}
</script>

<template>
  <Label class="text-sm font-medium">Select days of the week:</Label> 
  
  <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5">
    <div v-for="d in days" :key="d.key" class="flex items-center gap-3 rounded-lg border bg-background p-2 min-w-0">
      <Checkbox :id="`day-${d.key}`" :model-value="model.includes(d.key)" @update:model-value="(v:string|boolean) => toggle(d.key, v === true)" />
      <Label :for="`day-${d.key}`" class="cursor-pointer flex-1 min-w-0">{{ d.label }}</Label>
    </div>
  </div>
</template>
