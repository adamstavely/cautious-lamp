<template>
  <UiTable caption="Breakpoint names, the width each starts at, and the devices it suits" bordered>
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">From</th>
        <th scope="col">Typical device</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="point in BREAKPOINTS" :key="point.name">
        <th scope="row"><UiCode>{{ point.name }}</UiCode></th>
        <td>
          <span class="flex items-center gap-4">
            <span class="w-14 flex-none">{{ point.from }}</span>
            <span class="scale" aria-hidden="true"><span class="scale-bar" :class="point.width" /></span>
          </span>
        </td>
        <td>{{ point.device }}</td>
      </tr>
    </tbody>
  </UiTable>
</template>

<script setup>
import { UiCode, UiTable } from '../ui';

/** The breakpoints, with bars to scale against the largest. These are Tailwind's default screens: tailwind.config.js doesn't change them. */
const BREAKPOINTS = [
  { name: 'base', from: '0', width: 'w-1', device: 'Phones' },
  { name: 'sm', from: '640px', width: 'w-5/12', device: 'Large phones' },
  { name: 'md', from: '768px', width: 'w-1/2', device: 'Tablets' },
  { name: 'lg', from: '1024px', width: 'w-2/3', device: 'Small laptops' },
  { name: 'xl', from: '1280px', width: 'w-5/6', device: 'Desktops' },
  { name: '2xl', from: '1536px', width: 'w-full', device: 'Large displays' },
];
</script>

<style scoped>
.scale {
  @apply hidden md:block w-96;
}
.scale-bar {
  @apply block h-3 rounded-r-control bg-chart-1;
}
</style>
