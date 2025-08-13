<template>
  <div class="space-y-3">
    <div class="flex items-center gap-3">
      <Checkbox id="chk-windows" v-model:model-value="enabledModel" />
      <Label for="chk-windows" class="cursor-pointer">
        <slot name="label">Specify time window(s)</slot>
      </Label>
    </div>

    <div v-if="enabledModel" class="space-y-3">
      <div class="space-y-2">
        <div
          v-for="(tw, idx) in windowsModel"
          :key="idx"
          class="flex flex-wrap items-center gap-2 rounded-lg border bg-background p-3 max-w-[25em]"
        >
          <div class="flex items-center gap-2">
            <Label :for="`start-${idx}`" class="min-w-[1.5rem] text-xs text-muted-foreground">From</Label>
            <Input :id="`start-${idx}`" type="time" v-model="tw.start" class="w-28" />
          </div>

          <div class="flex items-center gap-2">
            <Label :for="`end-${idx}`" class="min-w-[1.0rem] text-xs text-muted-foreground">To</Label>
            <Input :id="`end-${idx}`" type="time" v-model="tw.end" class="w-28" />
          </div>
          <Button variant="destructive" size="sm" class="ml-auto text-white bg-red-700 hover:bg-red-800" @click="removeWindow(idx)">Remove</Button>
        </div>
      </div>

      <div class="flex gap-2">
        <Button size="sm" class="text-white bg-green-700" @click="addWindow">Add time window</Button>
        <Button variant="destructive" size="sm" class="text-white bg-red-700" v-if="windowsModel.length" @click="clearWindows">Clear all</Button>
      </div>

      <p class="text-xs text-muted-foreground">Examples: 06:30–07:30, 15:00–17:00</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface TimeWindow { start: string; end: string }

// v-models
const enabledModel = defineModel<boolean>('enabled', { default: false })
const windowsModel = defineModel<TimeWindow[]>('windows', { default: [] })

function addWindow() {
  windowsModel.value.push({ start: '', end: '' })
}
function removeWindow(i: number) {
  windowsModel.value.splice(i, 1)
}
function clearWindows() {
  windowsModel.value = []
}

watch(enabledModel, (en) => { if (!en) clearWindows() })
</script>
