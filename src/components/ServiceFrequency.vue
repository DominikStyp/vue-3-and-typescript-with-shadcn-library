<template>
  <div class="space-y-6">
    <!-- Main card -->
    <Card class="border shadow-sm">
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>Service frequency</CardTitle>
            <CardDescription>
              Choose how often you'd like us to service this unit.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <!-- Frequency list -->
          <div class="space-y-2">
            <Label class="text-sm font-medium">Frequency</Label>
            <RadioGroup v-model="selectedFrequency" class="grid gap-2">
              <div class="flex items-center gap-3">
                <RadioGroupItem id="freq-weekly" value="weekly" />
                <Label for="freq-weekly" class="cursor-pointer">Weekly</Label>
              </div>
              <div class="flex items-center gap-3">
                <RadioGroupItem id="freq-fortnightly" value="fortnightly" />
                <Label for="freq-fortnightly" class="cursor-pointer">Fortnightly (every 2 weeks)</Label>
              </div>
              <div class="flex items-center gap-3">
                <RadioGroupItem id="freq-4weeks" value="every_4_weeks" />
                <Label for="freq-4weeks" class="cursor-pointer">Every 4 weeks</Label>
              </div>
              <div class="flex items-center gap-3">
                <RadioGroupItem id="freq-none" value="none" />
                <Label for="freq-none" class="cursor-pointer">None</Label>
              </div>
              <div class="flex items-center gap-3">
                <RadioGroupItem id="freq-custom" value="custom" />
                <Label for="freq-custom" class="cursor-pointer">Custom</Label>
              </div>
            </RadioGroup>
          </div>

          <!-- Custom section -->
          <transition name="fade">
            <div v-if="selectedFrequency === 'custom'" class="mt-4 space-y-6 rounded-xl border bg-muted/20 p-4">
              <!-- Days of week -->
              <div class="space-y-2">
                <Label class="text-sm font-medium">Select service days</Label>
                <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5">
                  <div v-for="d in daysOfWeek" :key="d.key" class="flex items-center gap-3 rounded-lg border bg-background p-2 w-full min-w-0">
                    <Checkbox :id="`day-${d.key}`" :checked="daysSelected.includes(d.key)" @update:checked="(val:boolean)=>onDayToggle(d.key,val)" />
                    <Label :for="`day-${d.key}`" class="cursor-pointer flex-1 min-w-0 w-full">{{ d.label }}</Label>
                  </div>
                </div>
                <p class="text-xs text-gray-500">Pick any combination. Unchecking updates the configuration below.</p>
              </div>

              <div class="separator" />

              <!-- Time windows -->
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <Checkbox id="chk-windows" v-model:checked="timeWindowsEnabled" />
                  <Label for="chk-windows" class="cursor-pointer">Specify time window(s)</Label>
                </div>

                <div v-if="timeWindowsEnabled" class="space-y-3">
                  <div class="space-y-2">
                    <div v-for="(tw, idx) in timeWindows" :key="idx" class="flex flex-wrap items-center gap-2 rounded-lg border bg-background p-3">
                      <div class="flex items-center gap-2">
                        <Label :for="`start-${idx}`" class="min-w-[3.5rem] text-xs text-gray-500">Start</Label>
                        <Input :id="`start-${idx}`" type="time" v-model="tw.start" class="w-28" />
                      </div>
                      <span class="text-gray-500">—</span>
                      <div class="flex items-center gap-2">
                        <Label :for="`end-${idx}`" class="min-w-[3.5rem] text-xs text-gray-500">End</Label>
                        <Input :id="`end-${idx}`" type="time" v-model="tw.end" class="w-28" />
                      </div>
                      <Button variant="ghost" size="sm" class="ml-auto" @click="removeTimeWindow(idx)">Remove</Button>
                    </div>
                  </div>
                  <div class="flex gap-2">
                    <Button variant="secondary" size="sm" @click="addTimeWindow">Add time window</Button>
                    <Button variant="ghost" size="sm" @click="clearTimeWindows" v-if="timeWindows.length">Clear all</Button>
                  </div>
                  <p class="text-xs text-gray-500">Examples: 06:30–07:30, 15:00–17:00</p>
                </div>
              </div>

              <div class="separator" />

              <!-- Exact time -->
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <Checkbox id="chk-exact" v-model:checked="exactTimeEnabled" />
                  <Label for="chk-exact" class="cursor-pointer">Set exact time</Label>
                </div>
                <div v-if="exactTimeEnabled" class="flex items-center gap-3 rounded-lg border bg-background p-3">
                  <Label for="exact-time" class="text-xs text-gray-500">Time</Label>
                  <Input id="exact-time" type="time" v-model="exactTime" class="w-28" />
                  <Button variant="ghost" size="sm" @click="exactTime = ''" v-if="exactTime">Clear</Button>
                </div>
                <p v-if="timeWindowsEnabled && exactTimeEnabled" class="text-xs text-amber-600">Note: both windows and exact time are set — downstream logic should decide precedence.</p>
              </div>
            </div>
          </transition>
        </div>
      </CardContent>
    </Card>

    <!-- JSON preview card -->
    <Card class="border shadow-sm">
      <CardHeader>
        <CardTitle>Schedule JSON preview</CardTitle>
        <CardDescription>This is what would be sent back to the controller for persistence.</CardDescription>
      </CardHeader>
      <CardContent>
        <pre class="whitespace-pre-wrap rounded-lg bg-gray-100 p-4 text-sm">{{ scheduleJson }}</pre>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface TimeWindow { start: string; end: string }

type Frequency = 'weekly' | 'fortnightly' | 'every_4_weeks' | 'none' | 'custom'

const props = withDefaults(defineProps<{ scheduleConfig?: string | null }>(), {
  scheduleConfig: null
})

const selectedFrequency = ref<Frequency>('fortnightly')
const daysOfWeek = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' }
] as const
const daysSelected = ref<string[]>([])

const timeWindowsEnabled = ref(false)
const timeWindows = ref<TimeWindow[]>([])

const exactTimeEnabled = ref(false)
const exactTime = ref<string>('')

const applyConfig = (json: string | null | undefined) => {
  if (!json) { return }
  try {
    const cfg = JSON.parse(json)
    const freq = cfg?.frequency as Frequency | undefined
    if (freq) selectedFrequency.value = freq

    if (freq === 'custom') {
      const custom = cfg.custom ?? {}
      daysSelected.value = Array.isArray(custom.days) ? custom.days : []

      if (Array.isArray(custom.timeWindows) && custom.timeWindows.length) {
        timeWindowsEnabled.value = true
        timeWindows.value = custom.timeWindows
          .filter((tw: any) => typeof tw?.start === 'string' && typeof tw?.end === 'string')
          .map((tw: any) => ({ start: tw.start, end: tw.end }))
      }

      if (typeof custom.exactTime === 'string' && custom.exactTime) {
        exactTimeEnabled.value = true
        exactTime.value = custom.exactTime
      }
    }
  } catch {}
}

onMounted(() => applyConfig(props.scheduleConfig))
watch(() => props.scheduleConfig, (val) => applyConfig(val))

function onDayToggle(key: string, checked: boolean) {
  if (checked && !daysSelected.value.includes(key)) {
    daysSelected.value.push(key)
  } else if (!checked) {
    daysSelected.value = daysSelected.value.filter(k => k !== key)
  }
}

function addTimeWindow() { timeWindows.value.push({ start: '', end: '' }) }
function removeTimeWindow(idx: number) { timeWindows.value.splice(idx, 1) }
function clearTimeWindows() { timeWindows.value = [] }

watch(timeWindowsEnabled, (enabled) => { if (!enabled) clearTimeWindows() })
watch(exactTimeEnabled, (enabled) => { if (!enabled) exactTime.value = '' })

const scheduleJson = computed(() => {
  if (selectedFrequency.value !== 'custom') {
    return JSON.stringify({ frequency: selectedFrequency.value }, null, 2)
  }
  const custom: Record<string, any> = { days: [...daysSelected.value] }
  if (timeWindowsEnabled.value) {
    const cleaned = timeWindows.value
      .filter(tw => Boolean(tw.start && tw.end))
      .map(tw => ({ start: tw.start, end: tw.end }))
    if (cleaned.length) custom.timeWindows = cleaned
  }
  if (exactTimeEnabled.value && exactTime.value) {
    custom.exactTime = exactTime.value
  }
  return JSON.stringify({ frequency: 'custom', custom }, null, 2)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
