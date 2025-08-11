export type Frequency = 'weekly' | 'fortnightly' | 'every_4_weeks' | 'none' | 'custom'

export interface TimeWindow { start: string; end: string }

export interface CustomConfig {
  days: string[]
  timeWindows?: TimeWindow[]
  exactTime?: string
}

export interface ScheduleConfig {
  frequency: Frequency
  custom?: CustomConfig
}
