<script setup lang="ts">
import SelectionBar from "../selection/SelectionBar.vue";
import HutangBar from "@/components/item/hutang/bar/HutangBarMobile.vue";

import { ref, watch } from "vue";

import type { Debt, DebtData } from "@/types.vue";

const props = defineProps<{
  debtData: DebtData;
  fetchData: () => void;
}>();

const debts = ref([] as Debt[]);

const selectionBar = ref<InstanceType<typeof SelectionBar>>();

const emit = defineEmits([
  "trigger-tambahkan",
  "trigger-delete",
  "trigger-change-page",
  "trigger-change-interval",
  "trigger-change-sort",
  "trigger-edit",
]);

const type = "debts";
const checkChanged = ref(false);

watch(props, () => {
  debts.value = props.debtData;
});

const addHutangPiutang = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const selectDebt = () => {
  console.log("selectDebt");
  selectionBar.value?.checkSelected();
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
const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="d-flex flex-column mt-12 mb-12">
    <SelectionBar
      @trigger-select-all="checkboxAll"
      @trigger-tambahkan="addHutangPiutang"
      @trigger-delete="deleteDebt"
      @trigger-change-page="changePage"
      @trigger-change-interval="changeInterval"
      @trigger-change-sort="changeSort"
      ref="selectionBar"
      v-bind:type="type"
    />
    <HutangBar
      v-for="(debt, idx) in debts"
      v-bind:debt="debt"
      v-bind:key="idx"
      v-bind:check-changed="checkChanged"
      @trigger-select="selectDebt"
      @trigger-edit="editDebt"
      @trigger-delete="deleteDebt"
    />
  </div>
</template>
