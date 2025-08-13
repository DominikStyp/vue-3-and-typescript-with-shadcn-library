<template>
  <main class="mx-auto max-w-3xl p-6">
    <ServiceFrequencyCard :schedule-config="initialConfig" />
  </main>
</template>

<script setup lang="ts">
import ServiceFrequencyCard from './components/ServiceFrequency/ServiceFrequencyCard.vue';

const defaultConfig:string = JSON.stringify({
  frequency: 'fortnightly',
  custom: {
    days: ['mon'],
    timeWindows: [{ start: '06:30', end: '07:30' }]
  }
});


const initialConfig:string = localStorage.getItem('scheduleConfig') || defaultConfig;

</script>
