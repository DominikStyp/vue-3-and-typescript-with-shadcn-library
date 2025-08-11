<script setup lang="ts">
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
const model = defineModel<'weekly'|'fortnightly'|'every_4_weeks'|'none'|'custom'>({ required: true })
</script>

<template>
  <div class="space-y-2">
    <Label class="text-sm font-medium">Frequency</Label>
    <RadioGroup v-model="model" class="grid gap-2">
      <div class="flex items-center gap-3"><RadioGroupItem id="f1" value="weekly"/><Label for="f1">Weekly</Label></div>
      <div class="flex items-center gap-3"><RadioGroupItem id="f2" value="fortnightly"/><Label for="f2">Fortnightly (every 2 weeks)</Label></div>
      <div class="flex items-center gap-3"><RadioGroupItem id="f3" value="every_4_weeks"/><Label for="f3">Every 4 weeks</Label></div>
      <div class="flex items-center gap-3"><RadioGroupItem id="f4" value="none"/><Label for="f4">None</Label></div>
      <div class="flex items-center gap-3"><RadioGroupItem id="f5" value="custom"/><Label for="f5">Custom</Label></div>
    </RadioGroup>
  </div>
</template>
