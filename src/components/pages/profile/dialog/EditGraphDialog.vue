<script setup lang="ts">
// import GrafOption from "../option/GrafOption.vue";
import GrafOption from "../option/OptionList.vue";

import { useThemeStore } from "@/stores/theme";
import { ref } from "vue";
import { chartDefault } from "@/Constants.vue";

import type { Option } from "@/types.vue";

const { themeClasses } = useThemeStore();

const optionList = ref<Option[]>([]);

const chartDefaultKeys = Object.keys(chartDefault);

chartDefaultKeys.forEach((key) => {
  optionList.value.push({
    name: chartDefault[key].title,
    value: key,
  });
});

const graph_dialog = ref(false);
const isLoading = ref(false);

const idGraphOption = ref([
  "Graf 1",
  "Graf 2",
  "Graf 3",
  "Graf 4",
  "Graf 5",
  "Graf 6",
]);

let changes: string[] = [];
for (let i = 0; i < 6; i++) {
  changes.push("none");
}

function handleUpdateGraph(graph_num: number, graph_name: string) {
  if (graph_name == "none") return;
  localStorage.setItem(
    `chart-${graph_num}`,
    JSON.stringify(chartDefault[graph_name])
  );
}

function handleUpdateAllGraph() {
  console.log(changes);
  for (let i = 0; i < 6; i++) {
    handleUpdateGraph(i + 1, changes[i]);
  }
}

function handleSelectButton(graph_num: number, graph_event: any) {
  console.log(graph_event.target.value);
  changes[graph_num - 1] = graph_event.target.value;
}
</script>

<template>
  <v-dialog v-model="graph_dialog" persistent width="512">
    <template v-slot:activator="{ props }">
      <button :class="themeClasses.bgMain" class="button mt-2" v-bind="props">
        Pilih Graf
      </button>
    </template>
    <v-card :class="themeClasses.bgSecondary" class="rounded-lg">
      <v-card-text>
        <h3 class="text-center">Pilih Graf</h3>
        <v-col class="space-y-2">
          <GrafOption
            v-for="(id, i) in idGraphOption"
            :key="i"
            :title="'Pilih graf..'"
            :id="id"
            :optionList="optionList"
            @trigger-select-option="handleSelectButton"
          />
        </v-col>
      </v-card-text>
      <v-card-actions class="pl-10">
        <button
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="graph_dialog = false"
          :disabled="isLoading"
        >
          Batal
        </button>
        <button
          :class="themeClasses.bgMain"
          class="button mb-4"
          @click="
            graph_dialog = false;
            handleUpdateAllGraph();
          "
          :disabled="isLoading"
          :style="{ marginLeft: '10px' }"
        >
          Terima
        </button>
        <p class="pl-4" v-if="isLoading">Loading...</p>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
