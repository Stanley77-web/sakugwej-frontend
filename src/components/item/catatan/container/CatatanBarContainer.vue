<script setup lang="ts">
import SelectionBar from "../../selection/SelectionBar.vue";
import SectionItemContainer from "./TransactionContainerDesktop.vue";
import DetailTransaction from "../bar/DetailTransaction.vue";

import { ref, watch } from "vue";

import type { Transaction, TransactionData } from "@/types.vue";

const props = defineProps<{
  transactionData: TransactionData;
  fetchData: () => void;
}>();

const transactions = ref([] as TransactionData);

const selectionBar = ref<InstanceType<typeof SelectionBar>>();

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-change-page",
  "trigger-change-interval",
  "trigger-change-sort",
  "trigger-edit",
]);

const type = ref("transactions");
const checkChanged = ref(false);

watch(props, () => {
  transactions.value = props.transactionData;
});

const transactionDetail = ref({} as Transaction);

const addCatatan = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const selectTransaction = () => {
  console.log("selectTransaction");
  selectionBar.value?.checkSelected();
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

const hoverTransaction = (arg: Transaction) => {
  transactionDetail.value = arg;
};
const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="flex ml-8 flex-row mb-6 h-full">
    <div class="mt-2 flex-none">
      <DetailTransaction v-bind:transaction="transactionDetail" />
    </div>
    <div class="d-flex flex-column mb-6 mr-16 grow">
      <SelectionBar
        @trigger-select-all="checkboxAll"
        @trigger-tambahkan="addCatatan"
        @trigger-delete="deleteTransaction"
        @trigger-change-page="changePage"
        @trigger-change-interval="changeInterval"
        @trigger-change-sort="changeSort"
        v-bind:type="type"
        ref="selectionBar"
      />
      <SectionItemContainer
        v-for="(transaction, idx) in transactions"
        @trigger-select="selectTransaction"
        v-bind:transaction="transaction"
        v-bind:key="idx"
        v-bind:check-changed="checkChanged"
        :fetch-data="props.fetchData"
        @trigger-hover="hoverTransaction"
        @trigger-edit="editTransaction"
        @trigger-delete="deleteTransaction"
      />
    </div>
  </div>
</template>
