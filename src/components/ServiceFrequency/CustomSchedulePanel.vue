<template>
  <div class="mt-4 space-y-6 rounded-xl border bg-muted/20 p-4">
    <!-- Days of week -->

    <DaysSelector v-model:days="daysModel" :onDayToggle="onDayToggle" />

    <Separator />

    <!-- Time windows -->
    <TimeWindowsEditor v-model:enabled="windowsEnabledModel" v-model:windows="windowsModel" />

    <Separator />

    <!-- Exact time -->
    <div class="space-y-3">
      <ExactTimeEditor v-model:enabled="exactEnabledModel" v-model="exactTimeModel" />
      <p v-if="windowsEnabledModel && exactEnabledModel" class="text-xs text-amber-600">
        Note: both windows and exact time are set — downstream logic should decide precedence.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { Separator } from '@/components/ui/separator'
import TimeWindowsEditor from './TimeWindowsEditor.vue'
import ExactTimeEditor from './ExactTimeEditor.vue'
import DaysSelector from './DaysSelector.vue'

interface TimeWindow { start: string; end: string }

// v-model contracts
const daysModel = defineModel<string[]>('days', { default: [] })
const windowsEnabledModel = defineModel<boolean>('timeWindowsEnabled', { default: false })
const windowsModel = defineModel<TimeWindow[]>('timeWindows', { default: [] })
const exactEnabledModel = defineModel<boolean>('exactTimeEnabled', { default: false })
const exactTimeModel = defineModel<string>('exactTime', { default: '' })

function onDayToggle(key: string, checked: boolean) {
  if (checked && !daysModel.value.includes(key)) {
    daysModel.value = [...daysModel.value, key]
  } else if (!checked) {
    daysModel.value = daysModel.value.filter(k => k !== key)
  }
}

function clearTimeWindows() { windowsModel.value = [] }

watch(windowsEnabledModel, (en) => { if (!en) clearTimeWindows() })
watch(exactEnabledModel, (en) => { if (!en) exactTimeModel.value = '' })
</script>
