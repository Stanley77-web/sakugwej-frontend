<script setup lang="ts">
import { ref, watch } from "vue";
import { parseNominal, parseToDueDate, parseToDateDetail } from "@/utils/parse";
import { useThemeStore } from "@/stores/theme";

import type { Debt } from "@/types.vue";

const props = defineProps<{
  debt: Debt;
}>();

watch(props, () => {
  if (props.debt == null) {
    isHover.value = false;
  } else {
    isHover.value = true;
    debt.value = props.debt;
  }
});

const { themeClasses } = useThemeStore();

const debt = ref({} as Debt);
const isHover = ref(false);
</script>

<template>
  <div v-show="!isHover" class="w-[338px]"></div>
  <v-card
    class="mx-4 rounded-md w-fit h-full items-center my-2 px-4 text-black"
    :class="themeClasses.borderMain"
    width="306"
  >
    <div v-show="!isHover" class="m-4 mt-8">
      Arahkan kursor ke hutang untuk melihat detail
    </div>
    <div v-show="isHover">
      <div class="flex flex-row justify-center align-center mt-4">
        <img
          class="w-12 h-12"
          src="/src/assets/icons/hutang.png"
          :class="themeClasses.icon"
          alt="img"
        />
        <v-card-title class="text-center">{{
          debt.type == "credit" ? "Piutang" : "Hutang"
        }}</v-card-title>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Deskripsi:</v-card-text
        >
        <v-card-text class="p-0 mt-2">
          {{ debt.description }}
        </v-card-text>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Pelanggan:</v-card-text
        >
        <v-card-text class="p-0 mt-2">
          {{ debt.name }}
        </v-card-text>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Nominal:</v-card-text
        >
        <v-card-text class="p-0 mt-2">
          {{ parseNominal(debt.amount) }}
        </v-card-text>
      </div>
      <div
        :class="[themeClasses.bgSecondary, themeClasses.borderMain]"
        class="rounded p-2 m-4"
      >
        <v-card-text class="p-0 font-bold" :class="themeClasses.textDark"
          >Tanggal Mulai Hutang:</v-card-text
        >
        <v-card-text class="p-0">
          {{ parseToDateDetail(debt.startDate) }}
        </v-card-text>
        <v-card-text class="p-0 font-bold mt-2" :class="themeClasses.textDark"
          >Tanggal Deadline Hutang:</v-card-text
        >
        <v-card-text class="p-0">
          {{ parseToDateDetail(debt.dueDate) }}
        </v-card-text>
        <v-card-text class="p-0 font-bold mt-2" :class="themeClasses.textDark"
          >Sisa Waktu:</v-card-text
        >
        <v-card-text class="p-0">
          {{ parseToDueDate(debt.dueDate) }}
        </v-card-text>
      </div>
    </div>
  </v-card>
</template>

<style scoped></style>
