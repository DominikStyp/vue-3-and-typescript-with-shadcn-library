<template>
  <main class="mx-auto max-w-3xl p-6">
    <ServiceFrequencyCard :schedule-config="initialConfig" />
  </main>
</template>

<script setup lang="ts">
import ServiceFrequencyCard from './components/ServiceFrequency/ServiceFrequencyCard.vue';

// Demo initial config (can be '' or null to default to fortnightly)
const initialConfig = JSON.stringify({
  frequency: 'custom',
  custom: {
    days: ['mon'],
    timeWindows: [{ start: '06:30', end: '07:30' }]
  }
})
</script>
