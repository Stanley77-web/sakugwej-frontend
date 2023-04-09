<script setup lang="ts">
import CatatanBarContainer from "../item/catatan/container/CatatanBarContainer.vue";

import type { TransactionData, Transaction } from "@/types.vue";

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-change-page",
  "trigger-change-interval",
  "trigger-change-sort",
  "trigger-edit",
]);

const props = defineProps<{
  transactionData: TransactionData;
  fetchData: () => void;
}>();

const addCatatan = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const deleteTransaction = () => {
  emit("trigger-delete");
};

const editTransaction = (arg: Transaction) => {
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
    <h3 class="ml-24 mt-6 text-xl font-bold">Catatan</h3>
    <CatatanBarContainer
      @trigger-delete="deleteTransaction"
      @trigger-tambahkan="addCatatan"
      @trigger-change-page="changePage"
      @trigger-change-interval="changeInterval"
      @trigger-change-sort="changeSort"
      v-bind:transaction-data="transactionData"
      :fetch-data="props.fetchData"
      @trigger-edit="editTransaction"
    />
  </div>
</template>

<style scoped></style>
