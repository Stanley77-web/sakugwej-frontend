<script setup lang="ts">
import SectionItemBar from "../bar/TransactionBarDesktop.vue";
import { watch, ref } from "vue";
import { parseToToday } from "@/utils/parse";

import type { Transaction } from "@/types.vue";

const props = defineProps<{
  transaction: {
    interval: number;
    notes: Transaction[];
  };
  fetchData: () => void;
  checkChanged: boolean;
}>();

const transaction = ref(props.transaction);

watch(props, () => {
  transaction.value = props.transaction;
});

const emit = defineEmits([
  "trigger-select",
  "trigger-hover",
  "trigger-edit",
  "trigger-delete",
]);

const selectTransaction = () => {
  emit("trigger-select");
};

const fetchData = () => {
  props.fetchData();
  transaction.value = props.transaction;
};

const deleteTransaction = () => {
  emit("trigger-delete");
};

const editTransaction = (arg: Transaction) => {
  emit("trigger-edit", arg);
};

const hoverTransaction = (arg: Transaction) => {
  emit("trigger-hover", arg);
};
</script>

<template>
  <p class="h-fit mt-4 mb-2 text-center" :fetch-data="fetchData">
    {{ parseToToday(transaction.interval) }}
  </p>
  <SectionItemBar
    v-for="(note, idx) in transaction.notes"
    v-bind:transaction="note"
    v-bind:key="idx"
    @trigger-select="selectTransaction"
    :fetch-data="fetchData"
    v-bind:check-changed="props.checkChanged"
    @trigger-hover="hoverTransaction"
    @trigger-edit="editTransaction"
    @trigger-delete="deleteTransaction"
  />
</template>
