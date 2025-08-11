<script setup lang="ts">
import { watch } from 'vue';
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

</template>
