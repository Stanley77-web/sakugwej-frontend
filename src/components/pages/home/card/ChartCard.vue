<script setup lang="ts">
import { useThemeStore, getTheme } from "@/stores/theme";
import { api } from "@/Constants.vue";
import Chart, { type ChartConfiguration } from "chart.js/auto";
import { onMounted } from "vue";

const props = defineProps(["chart"]);
const theme = getTheme();

onMounted(async () => {
  const canvas: HTMLCanvasElement = document.getElementById(
    props.chart.id
  ) as HTMLCanvasElement;
  const chart: Promise<Chart> = makeChart(canvas);
  (await chart).render();

  window.addEventListener("resize", async () => {
    const ctx: CanvasRenderingContext2D = canvas.getContext(
      "2d"
    ) as CanvasRenderingContext2D;
    ctx.canvas.height = getHeight();
    ctx.canvas.width = getWidth();
    (await chart).render();
  });
});

function getHeight() {
  return 0.28 * window.screen.height;
}

function getWidth() {
  if (window.screen.width <= 1080) {
    return window.screen.width * 0.8;
  }
  return (window.screen.width * 0.8) / 3;
}

async function makeChart(canvas: HTMLCanvasElement): Promise<Chart> {
  let url = `${api}/graph?`;
  if (props.chart.amount !== undefined) {
    url += `amount=${props.chart.amount}&`;
  }
  if (props.chart.interval !== undefined) {
    url += `interval=${props.chart.interval}&`;
  }
  url += `backgroundColor=${theme}&graphName=${props.chart.graphName}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  let config: ChartConfiguration = data.graph;

  let chart = new Chart(canvas, config);
  return chart;
}

const { themeClasses } = useThemeStore();
</script>

<template>
  <div id="canvas-container">
    <canvas
      :class="themeClasses.borderMain"
      class="rounded-md mx-2 my-2 px-2"
      name="canvas"
      :id="props.chart.id"
      :width="getWidth()"
      :height="getHeight()"
      style="max-height: 330px"
    >
    </canvas>
  </div>
</template>
