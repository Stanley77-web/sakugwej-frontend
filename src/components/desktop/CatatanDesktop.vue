<script setup lang="ts">
import SelectionBar from "@/components/common/SelectionBar.vue";
import SectionItemContainer from "@/components/pages/catatan/container/CatatanContainerDesktop.vue";
import DetailTransaction from "@/components/pages/catatan/bar/DetailTransaction.vue";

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
const focus = ref(false);

watch(props, () => {
  transactions.value = props.transactionData;
});

const transactionDetail = ref({} as Transaction);

const addCatatan = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const selectTransaction = () => {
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
  if (focus.value) {
    if (!arg) {
      setTimeout(() => {
        focus.value = false;
        transactionDetail.value = null as unknown as Transaction;
      }, 5000);
    }
    return;
  }
  transactionDetail.value = arg;
};

const focusTransaction = (arg: Transaction) => {
  focus.value = true;
  transactionDetail.value = arg;
};

const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="ml-52 w-full d-flex flex-col">
    <h2 class="mx-8 my-4 font-bold">Catatan</h2>
    <div class="d-flex flex-row my-4 h-full">
      <DetailTransaction class="mx-8" v-bind:transaction="transactionDetail" />
      <div class="d-flex flex-column grow">
        <SelectionBar
          @trigger-select-all="checkboxAll"
          @trigger-tambahkan="addCatatan"
          @trigger-delete="deleteTransaction"
          @trigger-change-page="changePage"
          @trigger-change-interval="changeInterval"
          @trigger-change-sort="changeSort"
          v-bind:type="type"
          ref="selectionBar"
          :is-desktop-view="true"
        />
        <SectionItemContainer
          v-for="(transaction, idx) in transactions"
          @trigger-select="selectTransaction"
          v-bind:transaction="transaction"
          v-bind:key="idx"
          v-bind:check-changed="checkChanged"
          :fetch-data="props.fetchData"
          @trigger-hover="hoverTransaction"
          @trigger-focus="focusTransaction"
          @trigger-edit="editTransaction"
          @trigger-delete="deleteTransaction"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
