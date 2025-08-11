<template>
  <div class="space-y-3">
    <div class="flex items-center gap-3">
      <Checkbox id="chk-exact" v-model:model-value="enabledModel" />
      <Label for="chk-exact" class="cursor-pointer">
        <slot name="label">Set exact time</slot>
      </Label>
    </div>

    <div v-if="enabledModel" class="flex items-center gap-3 rounded-lg border bg-background p-3">
      <Label for="exact-time" class="text-xs text-muted-foreground">Time</Label>
      <Input id="exact-time" type="time" v-model="timeModel" class="w-28" />
      <Button variant="ghost" size="sm" v-if="timeModel" @click="timeModel = ''">Clear</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

// v-models
const enabledModel = defineModel<boolean>('enabled', { default: false })
const timeModel = defineModel<string>({ default: '' })

// Auto-clear time when disabled
watch(enabledModel, (en) => { if (!en) timeModel.value = '' })
</script>
