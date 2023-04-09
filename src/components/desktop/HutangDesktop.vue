<script setup lang="ts">
import HutangBarContainer from "../item/hutang/container/HutangBarContainer.vue";

import type { DebtData } from "@/types.vue";
import type { Debt } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-change-page",
  "trigger-change-interval",
  "trigger-change-sort",
  "trigger-edit",
]);

const props = defineProps<{
  debtData: DebtData;
  fetchData: () => void;
}>();

const addHutangPiutang = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const deleteDebt = () => {
  emit("trigger-delete");
};
const editDebt = (arg: Debt) => {
  emit("trigger-edit", arg);
};
const changePage = (page: number) => {
  emit("trigger-change-page", page);
};
const changeInterval = (interval: string) => {
  emit("trigger-change-interval", interval);
};
const changeSort = (sort: string) => {
  emit("trigger-change-sort", sort);
};
</script>

<template>
  <div class="w-full h-screen flex flex-col">
    <h3 class="ml-24 mt-6 text-xl font-bold">Hutang</h3>
    <HutangBarContainer
      @trigger-tambahkan="addHutangPiutang"
      @trigger-delete="deleteDebt"
      @trigger-edit="editDebt"
      @trigger-change-page="changePage"
      @trigger-change-interval="changeInterval"
      @trigger-change-sort="changeSort"
      v-bind:debt-data="props.debtData"
      :fetch-data="props.fetchData"
    />
  </div>
</template>

<style scoped></style>
