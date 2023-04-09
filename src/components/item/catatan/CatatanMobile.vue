<script setup lang="ts">
import SelectionBar from "./../selection/SelectionBar.vue";
import SectionItemContainer from "./container/TransactionContainerMobile.vue";
import { ref, watch } from "vue";

import type { TransactionData, Transaction } from "@/types.vue";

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
const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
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
    @trigger-edit="editTransaction"
    v-bind:transaction="transaction"
    v-bind:key="idx"
    v-bind:check-changed="checkChanged"
    :fetch-data="props.fetchData"
  />
</template>
