<script setup lang="ts">
import { watch } from 'vue';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { useScheduleConfig } from '@/composables/useScheduleConfig'
import FrequencyList from './FrequencyList.vue'
import CustomSchedulePanel from './CustomSchedulePanel.vue'
import ScheduleJSONPreview from './ScheduleJSONPreview.vue';

const props = withDefaults(defineProps<{ scheduleConfig?: string | null }>(), { scheduleConfig: null })
const {
  selectedFrequency, daysSelected,
  timeWindowsEnabled, timeWindows,
  exactTimeEnabled, exactTime,
  scheduleJson, applyConfig, toggleDay,
  addTimeWindow, removeTimeWindow, clearTimeWindows,
} = useScheduleConfig(props.scheduleConfig)

watch(() => props.scheduleConfig, applyConfig)
</script>

<template>

  <Card>

    <CardHeader>
      <CardTitle>Servicing Frequence</CardTitle>
      <CardDescription>Servicing frequence configuration</CardDescription>
    </CardHeader>

    <CardContent>
        <FrequencyList v-model="selectedFrequency" />

        <CustomSchedulePanel
            v-if="selectedFrequency === 'custom'"
            v-model:days="daysSelected"
            v-model:timeWindowsEnabled="timeWindowsEnabled"
            v-model:timeWindows="timeWindows"   
            v-model:exactTimeEnabled="exactTimeEnabled"
            v-model:exactTime="exactTime"
            :onToggleDay="toggleDay"
            :onAddWindow="addTimeWindow"
            :onRemoveWindow="removeTimeWindow"
            :onClearWindows="clearTimeWindows"
        />

        <div class="space-y-3"></div>

        <ScheduleJSONPreview :json="scheduleJson" />

    </CardContent>

    <CardFooter>
      2025 © Service Frequency Scheduler
      <span class="text-xs text-muted-foreground">&nbsp; Powered by Vue 3</span>
    </CardFooter>
  </Card>
    

</template>
