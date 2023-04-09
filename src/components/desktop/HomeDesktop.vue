<script setup lang="ts">
import AccountCardContainer from "../item/home/container/AccountCardContainer.vue";
import ChartContainer from "../item/home/container/ChartContainer.vue";

import type { AccountData, Account } from "@/types.vue";

const emit = defineEmits(["trigger-edit"]);

const props = defineProps<{
  accountData: AccountData;
  fetchData: () => void;
}>();

const editAccount = (arg: Account) => {
  emit("trigger-edit", arg);
};
</script>

<template>
  <div class="w-full h-screen flex flex-col overflow-auto">
    <h3 class="ml-24 mt-6 text-xl font-bold">Home</h3>
    <AccountCardContainer
      @trigger-edit="editAccount"
      v-bind:account-data="props.accountData"
      :fetch-data="props.fetchData"
    />
    <ChartContainer />
  </div>
</template>

<style scoped></style>
