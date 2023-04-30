<script setup lang="ts">
import SelectionBar from "@/components/common/SelectionBar.vue";
import HutangBar from "@/components/pages/hutang/bar/HutangBarDesktop.vue";
import DetailHutang from "@/components/pages/hutang/bar/DetailHutang.vue";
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
const focus = ref(false);

watch(props, () => {
  debts.value = props.debtData;
});

const debtDetail = ref({} as Debt);

const addHutangPiutang = (arg: boolean) => {
  emit("trigger-tambahkan", arg);
};
const selectDebt = () => {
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

const hoverDebt = (arg: Debt) => {
  if (focus.value) {
    if (!arg) {
      setTimeout(() => {
        focus.value = false;
        debtDetail.value = null as unknown as Debt;
      }, 5000);
    }
    return;
  }
  debtDetail.value = arg;
};

const focusDebt = (arg: Debt) => {
  focus.value = true;
  debtDetail.value = arg;
};

const checkboxAll = () => {
  checkChanged.value = !checkChanged.value;
};
</script>

<template>
  <div class="ml-52 w-full d-flex flex-col">
    <h2 class="mx-8 my-4 font-bold">Hutang</h2>
    <div class="d-flex flex-row my-4 h-full">
      <DetailHutang class="mx-8" v-bind:debt="debtDetail" />
      <div class="d-flex flex-column grow">
        <SelectionBar
          @trigger-select-all="checkboxAll"
          @trigger-tambahkan="addHutangPiutang"
          @trigger-delete="deleteDebt"
          @trigger-change-page="changePage"
          @trigger-change-interval="changeInterval"
          @trigger-change-sort="changeSort"
          ref="selectionBar"
          v-bind:type="type"
          :is-desktop-view="true"
        />
        <HutangBar
          v-for="(debt, idx) in debts"
          v-bind:debt="debt"
          v-bind:key="idx"
          v-bind:check-changed="checkChanged"
          @trigger-hover="hoverDebt"
          @trigger-focus="focusDebt"
          @trigger-select="selectDebt"
          @trigger-edit="editDebt"
          @trigger-delete="deleteDebt"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
