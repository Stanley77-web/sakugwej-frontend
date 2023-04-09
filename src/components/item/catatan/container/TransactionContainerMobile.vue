<script setup lang="ts">
import SectionItemBar from "../bar/TransactionBarMobile.vue";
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

const emit = defineEmits(["trigger-select", "trigger-edit", "trigger-delete"]);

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
</script>

<template>
  <p
    class="w-[600px] h-fit self-center mx-auto mt-4 mb-2 px-7"
    :fetch-data="fetchData"
  >
    {{ parseToToday(transaction.interval) }}
  </p>
  <SectionItemBar
    v-for="(note, idx) in transaction.notes"
    v-bind:transaction="note"
    v-bind:key="idx"
    @trigger-select="selectTransaction"
    :fetch-data="fetchData"
    v-bind:check-changed="props.checkChanged"
    @trigger-edit="editTransaction"
    @trigger-delete="deleteTransaction"
  />
</template>
