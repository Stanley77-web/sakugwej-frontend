<script setup lang="ts">
import ChartCard from "../card/ChartCard.vue";
interface Chart {
  id: string;
  amount?: number;
  interval?: string;
  backgroundColor: string;
  graphName: string;
}

const data: Chart[] = [];
const charts = data;

for (let i = 1; i <= 6; i++) {
  let temp = localStorage.getItem(`chart-${i}`);

  charts.push({
    id: `canvas-${i}`,
    amount: temp ? JSON.parse(temp).amount : undefined,
    interval: temp ? JSON.parse(temp).interval : undefined,
    backgroundColor: temp ? JSON.parse(temp).backgroundColor : "defaultBar",
    graphName: temp ? JSON.parse(temp).graphName : "debitCreditLastXDays",
  });
}
</script>

<template>
  <div class="flex flex-wrap mt-4 pl-6">
    <ChartCard v-for="(chart, i) in charts" :key="i" v-bind:chart="chart" />
  </div>
</template>
