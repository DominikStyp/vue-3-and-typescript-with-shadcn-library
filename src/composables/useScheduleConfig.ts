import { computed, ref, watch } from 'vue'
import type { Frequency, TimeWindow, ScheduleConfig } from '@/types/schedule'

// Composable to manage schedule configuration
// It handles frequency selection, custom days, time windows, 
// and exact time settings

export function useScheduleConfig(initialJson?: string | null) {
  const selectedFrequency = ref<Frequency>('fortnightly')
  const daysSelected = ref<string[]>([])
  const timeWindowsEnabled = ref(false)
  const timeWindows = ref<TimeWindow[]>([])
  const exactTimeEnabled = ref(false)
  const exactTime = ref('')

  function applyConfig(json?: string | null) {
    if (!json) return
    try {
      const cfg = JSON.parse(json) as ScheduleConfig

      if (cfg.frequency) selectedFrequency.value = cfg.frequency

      // if frequency is custom, we need to handle custom settings 
      if (cfg.frequency === 'custom') {
        const c = cfg.custom ?? { days: [] }

        daysSelected.value = Array.isArray(c.days) ? c.days : []

        if (Array.isArray(c.timeWindows) && c.timeWindows.length) {
          timeWindowsEnabled.value = true
          timeWindows.value = c.timeWindows.map(t => ({ start: t.start, end: t.end }))
        } else {
          timeWindowsEnabled.value = false
          timeWindows.value = []
        }

        if (typeof c.exactTime === 'string' && c.exactTime) {
          exactTimeEnabled.value = true
          exactTime.value = c.exactTime
        } else {
          exactTimeEnabled.value = false
          exactTime.value = ''
        }
      }

    } catch {  }
  }

  if (initialJson) applyConfig(initialJson)

  watch(timeWindowsEnabled, en => { if (!en) timeWindows.value = [] })
  watch(exactTimeEnabled, en => { if (!en) exactTime.value = '' })

  const scheduleJson = computed(() => {
    if (selectedFrequency.value !== 'custom') {
      return JSON.stringify({ frequency: selectedFrequency.value } satisfies ScheduleConfig, null, 2)
    }

    const custom: any = { days: [...daysSelected.value] }

    if (timeWindowsEnabled.value) {
      const cleaned = timeWindows.value.filter(t => t.start && t.end)
      if (cleaned.length) custom.timeWindows = cleaned
    }

    if (exactTimeEnabled.value && exactTime.value) custom.exactTime = exactTime.value

    const strigifiedSchedule = JSON.stringify({ frequency: 'custom', custom } satisfies ScheduleConfig, null, 2)

    localStorage.setItem('scheduleConfig', strigifiedSchedule);

    return strigifiedSchedule;
  })

  function toggleDay(key: string, checked: boolean) {
    daysSelected.value = checked
      ? Array.from(new Set([...daysSelected.value, key]))
      : daysSelected.value.filter(k => k !== key)
  }

  function addTimeWindow() { 
    timeWindows.value.push({ start: '', end: '' }) 
  }

  function removeTimeWindow(i: number) {
     timeWindows.value.splice(i, 1) 
  }

  function clearTimeWindows() {
     timeWindows.value = [] 
  }

  return {
    // state
    selectedFrequency, daysSelected,
    timeWindowsEnabled, timeWindows,
    exactTimeEnabled, exactTime,
    // computed
    scheduleJson,
    // actions
    applyConfig, toggleDay, addTimeWindow, 
    removeTimeWindow, clearTimeWindows,
  }
}
