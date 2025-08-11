<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
const model = defineModel<'weekly'|'fortnightly'|'every_4_weeks'|'none'|'custom'>({ required: true })
</script>

<template>
  <div class="space-y-2">

    <Label class="text-sm font-medium">Choose the frequency:</Label>
     <Select v-model="model">
      <SelectTrigger>
        <SelectValue placeholder="Weekly" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="weekly">
            Weekly
          </SelectItem>
          <SelectItem value="fortnightly">
            Fortnightly (every 2 weeks)
          </SelectItem>
          <SelectItem value="every_4_weeks">
            Every 4 weeks
          </SelectItem>
          <SelectItem value="none">
            None
          </SelectItem>
          <SelectItem value="custom">
            Custom
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  </div>
</template>
