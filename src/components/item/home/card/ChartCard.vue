<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { backendUrl } from "@/Constants.vue";
import Chart, { type ChartConfiguration } from "chart.js/auto";
import { onMounted } from "vue";

const api = backendUrl;
const props = defineProps(["chart"]);

let chartElmt: Chart;

onMounted(() => {
  makeChart();
  window.addEventListener("resize", () => {
    chartElmt.resize(getWidth(), getHeight());
  });
});

function getHeight() {
  return 0.295 * window.screen.height;
}

function getWidth() {
  return (window.screen.width - 400 - 100) / 3;
}

async function makeChart() {
  const chartCanvas = document.getElementById(
    props.chart.id
  ) as HTMLCanvasElement;
  let url = `${api}/graph?`;
  if (props.chart.amount !== undefined) {
    url += `amount=${props.chart.amount}&`;
  }
  url += `backgroundColor=${props.chart.backgroundColor}&graphName=${props.chart.graphName}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  const data = await response.json();

  if (response.status !== 200) {
    throw new Error(data.message);
  }

  let config: ChartConfiguration = data.graph;

  chartElmt = new Chart(chartCanvas, config);
  chartElmt.render();
}

const { themeClasses } = useThemeStore();
</script>

<template>
  <div id="canvas-container">
    <canvas
      :class="themeClasses.borderMain"
      class="rounded-md mx-4 my-5 px-2"
      :id="props.chart.id"
      :width="getWidth()"
      :height="getHeight()"
      style="max-height: 330px"
    ></canvas>
  </div>
</template>
